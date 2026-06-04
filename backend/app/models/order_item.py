# from sqlalchemy import Column
# from sqlalchemy import Integer
# from sqlalchemy import Float
# from sqlalchemy import ForeignKey

# from app.database.database import Base


# class OrderItem(Base):
#     __tablename__ = "order_items"

#     id = Column(Integer, primary_key=True)

#     order_id = Column(
#         Integer,
#         ForeignKey("orders.id")
#     )

#     product_id = Column(
#         Integer,
#         ForeignKey("products.id")
#     )

#     quantity = Column(Integer)

#     unit_price = Column(Float)
from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import Float
from sqlalchemy import ForeignKey

from app.databases.database import Base


class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True)

    order_id = Column(
        Integer,
        ForeignKey("orders.id")
    )

    product_id = Column(
        Integer,
        ForeignKey("products.id")
    )

    quantity = Column(Integer)

    unit_price = Column(Float)