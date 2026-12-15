import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from watchlist_sync import router as watchlist_sync_router
from reconcile_schedule import router as reconcile_schedule_router
from fetch_bundle import router as fetch_bundle_router
from collect_decision import router as collect_decision_router
from export_snapshot import router as export_snapshot_router
from annotate_receipt import router as annotate_receipt_router
from resolve_index import router as resolve_index_router
from load_window import router as load_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(watchlist_sync_router)
api.include_router(reconcile_schedule_router)
api.include_router(fetch_bundle_router)
api.include_router(collect_decision_router)
api.include_router(export_snapshot_router)
api.include_router(annotate_receipt_router)
api.include_router(resolve_index_router)
api.include_router(load_window_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
