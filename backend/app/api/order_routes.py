# POST /orders
# GET /orders
# GET /orders/{id}
# PUT /orders/{id}/cancel
from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.databases.database import get_db

from app.models.customer import Customer
from app.models.product import Product
from app.models.order import Order
from app.models.order_item import OrderItem

from app.schemas.order_schema import OrderCreate

router = APIRouter(
    prefix="/api/orders",
    tags=["Orders"]
)


#Create Order API
@router.post("/")
def create_order(
    payload: OrderCreate,
    db: Session = Depends(get_db)
):

    customer = (
        db.query(Customer)
        .filter(
            Customer.id == payload.customer_id
        )
        .first()
    )

    if not customer:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    if not payload.items:
        raise HTTPException(
            status_code=400,
            detail="Order must contain at least one item",
        )

    quantity_by_product: dict[int, int] = {}
    for item in payload.items:
        quantity_by_product[item.product_id] = (
            quantity_by_product.get(item.product_id, 0) + item.quantity
        )

    total_amount = 0
    order_items = []

    for product_id, quantity in quantity_by_product.items():
        product = (
            db.query(Product)
            .filter(Product.id == product_id)
            .first()
        )

        if not product:
            raise HTTPException(
                status_code=404,
                detail=f"Product {product_id} not found",
            )

        if product.stock_quantity < quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient stock for {product.name}",
            )

        line_total = product.price * quantity
        total_amount += line_total

        order_items.append(
            {
                "product": product,
                "quantity": quantity,
                "unit_price": product.price,
            }
        )

    order = Order(
        customer_id=payload.customer_id,
        total_amount=total_amount,
        status="Confirmed"
    )

    db.add(order)
    db.commit()
    db.refresh(order)

    for item in order_items:

        item["product"].stock_quantity -= item["quantity"]

        order_item = OrderItem(
            order_id=order.id,
            product_id=item["product"].id,
            quantity=item["quantity"],
            unit_price=item["unit_price"]
        )

        db.add(order_item)

    db.commit()

    return {
        "message": "Order created successfully",
        "order_id": order.id,
        "total_amount": total_amount
    }


#Get Orders API
@router.get("/")
def get_orders(
    db: Session = Depends(get_db)
):
    return db.query(Order).all()

#Get Single Order
@router.get("/{order_id}")
def get_order(
    order_id: int,
    db: Session = Depends(get_db)
):

    order = (
        db.query(Order)
        .filter(Order.id == order_id)
        .first()
    )

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    return order


#Cancel Order API
@router.put("/{order_id}/cancel")
def cancel_order(
    order_id: int,
    db: Session = Depends(get_db)
):

    order = (
        db.query(Order)
        .filter(Order.id == order_id)
        .first()
    )

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    if order.status == "Cancelled":
        raise HTTPException(
            status_code=400,
            detail="Order is already cancelled",
        )

    for item in order.items:
        product = (
            db.query(Product)
            .filter(Product.id == item.product_id)
            .first()
        )
        if product:
            product.stock_quantity += item.quantity

    order.status = "Cancelled"

    db.commit()

    return {
        "message": "Order cancelled"
    }