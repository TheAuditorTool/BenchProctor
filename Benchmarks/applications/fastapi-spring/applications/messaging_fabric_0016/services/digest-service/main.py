import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from digest_roll import router as digest_roll_router
from archive_summary import router as archive_summary_router
from publish_ledger import router as publish_ledger_router
from collect_window import router as collect_window_router
from compact_policy import router as compact_policy_router
from prune_snapshot import router as prune_snapshot_router
from export_schedule import router as export_schedule_router
from summarize_delivery import router as summarize_delivery_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(digest_roll_router)
api.include_router(archive_summary_router)
api.include_router(publish_ledger_router)
api.include_router(collect_window_router)
api.include_router(compact_policy_router)
api.include_router(prune_snapshot_router)
api.include_router(export_schedule_router)
api.include_router(summarize_delivery_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
