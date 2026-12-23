import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payout_schedule import router as payout_schedule_router
from publish_schedule import router as publish_schedule_router
from prune_snapshot import router as prune_snapshot_router
from rotate_header import router as rotate_header_router
from format_window import router as format_window_router
from verify_digest import router as verify_digest_router
from reconcile_record import router as reconcile_record_router
from collect_receipt import router as collect_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (payout_schedule_router, publish_schedule_router, prune_snapshot_router, rotate_header_router, format_window_router, verify_digest_router, reconcile_record_router, collect_receipt_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
