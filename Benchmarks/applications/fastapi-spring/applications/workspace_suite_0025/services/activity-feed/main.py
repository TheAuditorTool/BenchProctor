import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from activity_stream import router as activity_stream_router
from merge_manifest import router as merge_manifest_router
from summarize_header import router as summarize_header_router
from load_comment import router as load_comment_router
from validate_window import router as validate_window_router
from publish_window import router as publish_window_router
from validate_snapshot import router as validate_snapshot_router
from annotate_ledger import router as annotate_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(activity_stream_router)
api.include_router(merge_manifest_router)
api.include_router(summarize_header_router)
api.include_router(load_comment_router)
api.include_router(validate_window_router)
api.include_router(publish_window_router)
api.include_router(validate_snapshot_router)
api.include_router(annotate_ledger_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
