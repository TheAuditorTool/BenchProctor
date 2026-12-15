import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from warehouse_sync import router as warehouse_sync_router
from export_checkpoint import router as export_checkpoint_router
from normalize_policy import router as normalize_policy_router
from export_summary import router as export_summary_router
from resolve_stock import router as resolve_stock_router
from render_header import router as render_header_router
from format_stock import router as format_stock_router
from build_batch import router as build_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (warehouse_sync_router, export_checkpoint_router, normalize_policy_router, export_summary_router, resolve_stock_router, render_header_router, format_stock_router, build_batch_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
