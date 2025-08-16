from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from src.api.routers import analysis
from src.database.session import create_db_and_tables, get_db
from arq import create_pool
from arq.connections import RedisSettings
import os

app = FastAPI(title="CV Optimizer API")

REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")

@app.on_event("startup")
async def startup():
    create_db_and_tables()
    app.state.redis = await create_pool(RedisSettings.from_dsn(REDIS_URL))

@app.on_event("shutdown")
async def shutdown():
    await app.state.redis.close()


app.include_router(analysis.router, prefix="/analysis", tags=["analysis"])

@app.get("/")
def read_root(db: Session = Depends(get_db)):
    return {"message": "Welcome to the CV Optimizer API"}
