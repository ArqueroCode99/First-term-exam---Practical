from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import crud, schemas, database

router = APIRouter(prefix="/products", tags=["Products"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/")
def create(product: schemas.ProductCreate, db: Session = Depends(get_db)):
    return crud.create_product(db, product)

@router.get("/")
def read_all(db: Session = Depends(get_db)):
    return crud.get_products(db)

@router.get("/{id}")
def read_one(id: int, db: Session = Depends(get_db)):
    return crud.get_product(db, id)

@router.put("/{id}")
def update(id: int, product: schemas.ProductCreate, db: Session = Depends(get_db)):
    return crud.update_product(db, id, product)

@router.delete("/{id}")
def delete(id: int, db: Session = Depends(get_db)):
    return crud.delete_product(db, id)