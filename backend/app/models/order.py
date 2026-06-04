# from sqlalchemy import Column
# from sqlalchemy import Integer
# from sqlalchemy import String
# from sqlalchemy import Float
# from sqlalchemy import ForeignKey

# from app.database.database import Base


# class Order(Base):
#     __tablename__ = "orders"

#     id = Column(Integer, primary_key=True)
#     customer_id = Column(
#         Integer,
#         ForeignKey("customers.id")
#     )

#     total_amount = Column(Float)
#     status = Column(String)
from sqlalchemy import Column, Integer, Float, String, ForeignKey
from sqlalchemy.orm import relationship

from app.databases.database import Base


class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True)

    customer_id = Column(
        Integer,
        ForeignKey("customers.id"),
        nullable=False
    )

    total_amount = Column(Float, nullable=False)

    status = Column(
        String,
        default="Confirmed"
    )

    customer = relationship("Customer")

    items = relationship(
        "OrderItem",
        cascade="all, delete"
    )