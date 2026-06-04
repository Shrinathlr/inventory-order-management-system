from app.databases.database import Base
from app.databases.database import engine

from app.models.product import Product
from app.models.customer import Customer
from app.models.order import Order
from app.models.order_item import OrderItem

Base.metadata.create_all(bind=engine)

print("Tables Created")