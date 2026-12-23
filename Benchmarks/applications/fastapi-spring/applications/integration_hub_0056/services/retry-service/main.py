import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from retry_queue import router as retry_queue_router
from verify_receipt import router as verify_receipt_router
from compact_snapshot import router as compact_snapshot_router
from collect_threshold import router as collect_threshold_router
from validate_record import router as validate_record_router
from collect_window import router as collect_window_router
from publish_header import router as publish_header_router
from resolve_snapshot import router as resolve_snapshot_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (retry_queue_router, verify_receipt_router, compact_snapshot_router, collect_threshold_router, validate_record_router, collect_window_router, publish_header_router, resolve_snapshot_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
