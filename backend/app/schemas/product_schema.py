from pydantic import BaseModel, Field

class ProductCreate(BaseModel):
    name: str
    sku: str
    description: str
    price: float = Field(gt=0)
    stock_quantity: int = Field(ge=0)


class ProductResponse(ProductCreate):
    id: int

    class Config:
        from_attributes = True