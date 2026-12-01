import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from sku_lookup import router as sku_lookup_router
from publish_record import router as publish_record_router
from load_profile import router as load_profile_router
from validate_receipt import router as validate_receipt_router
from publish_manifest import router as publish_manifest_router
from enrich_receipt import router as enrich_receipt_router
from prune_stock import router as prune_stock_router
from prune_config import router as prune_config_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(sku_lookup_router)
app.include_router(publish_record_router)
app.include_router(load_profile_router)
app.include_router(validate_receipt_router)
app.include_router(publish_manifest_router)
app.include_router(enrich_receipt_router)
app.include_router(prune_stock_router)
app.include_router(prune_config_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
