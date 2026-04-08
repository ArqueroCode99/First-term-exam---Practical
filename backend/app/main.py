from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine
from .routes import products

# Crear tablas
Base.metadata.create_all(bind=engine)

app = FastAPI()

# 🔥 CORS (OBLIGATORIO para frontend en S3)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 🔓 Permite todas (para desarrollo/demo)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rutas
app.include_router(products.router)