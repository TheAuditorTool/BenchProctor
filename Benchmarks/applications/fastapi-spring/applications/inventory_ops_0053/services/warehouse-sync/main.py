import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from warehouse_sync import router as warehouse_sync_router
from prune_stock import router as prune_stock_router
from enrich_schedule import router as enrich_schedule_router
from archive_batch import router as archive_batch_router
from enrich_config import router as enrich_config_router
from publish_receipt import router as publish_receipt_router
from enrich_window import router as enrich_window_router
from load_checkpoint import router as load_checkpoint_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (warehouse_sync_router, prune_stock_router, enrich_schedule_router, archive_batch_router, enrich_config_router, publish_receipt_router, enrich_window_router, load_checkpoint_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
