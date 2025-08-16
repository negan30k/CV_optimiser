from arq import connections
from .tasks import run_analysis
import os

REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")

async def startup(ctx):
    print("Worker starting up...")

async def shutdown(ctx):
    print("Worker shutting down...")

class WorkerSettings:
    functions = [run_analysis]
    on_startup = startup
    on_shutdown = shutdown
    redis_settings = connections.RedisSettings.from_dsn(REDIS_URL)
