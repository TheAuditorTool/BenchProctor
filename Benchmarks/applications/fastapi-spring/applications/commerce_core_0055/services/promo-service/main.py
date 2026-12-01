import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from promo_apply import router as promo_apply_router
from export_order import router as export_order_router
from fetch_record import router as fetch_record_router
from validate_snapshot import router as validate_snapshot_router
from summarize_index import router as summarize_index_router
from format_receipt import router as format_receipt_router
from load_order import router as load_order_router
from prune_ledger import router as prune_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(promo_apply_router)
app.include_router(export_order_router)
app.include_router(fetch_record_router)
app.include_router(validate_snapshot_router)
app.include_router(summarize_index_router)
app.include_router(format_receipt_router)
app.include_router(load_order_router)
app.include_router(prune_ledger_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
