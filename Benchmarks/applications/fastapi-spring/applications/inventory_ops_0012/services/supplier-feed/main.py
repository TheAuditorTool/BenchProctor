import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from supplier_feed import router as supplier_feed_router
from annotate_ledger import router as annotate_ledger_router
from load_reservation import router as load_reservation_router
from normalize_index import router as normalize_index_router
from summarize_window import router as summarize_window_router
from prune_threshold import router as prune_threshold_router
from validate_stock import router as validate_stock_router
from annotate_batch import router as annotate_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(supplier_feed_router)
app.include_router(annotate_ledger_router)
app.include_router(load_reservation_router)
app.include_router(normalize_index_router)
app.include_router(summarize_window_router)
app.include_router(prune_threshold_router)
app.include_router(validate_stock_router)
app.include_router(annotate_batch_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
