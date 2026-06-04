from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String

from app.databases.database import Base


class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True)
    first_name = Column(String)
    last_name = Column(String)
    email = Column(String, unique=True)
    phone = Column(String)