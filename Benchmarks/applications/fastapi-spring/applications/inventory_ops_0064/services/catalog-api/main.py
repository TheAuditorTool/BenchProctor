import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from sku_lookup import router as sku_lookup_router
from audit_manifest import router as audit_manifest_router
from archive_ledger import router as archive_ledger_router
from annotate_stock import router as annotate_stock_router
from compact_window import router as compact_window_router
from summarize_config import router as summarize_config_router
from validate_checkpoint import router as validate_checkpoint_router
from publish_supplier import router as publish_supplier_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (sku_lookup_router, audit_manifest_router, archive_ledger_router, annotate_stock_router, compact_window_router, summarize_config_router, validate_checkpoint_router, publish_supplier_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
