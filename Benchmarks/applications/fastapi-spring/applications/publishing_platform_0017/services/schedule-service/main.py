import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from publish_schedule import router as publish_schedule_router
from render_index import router as render_index_router
from render_config import router as render_config_router
from rotate_manifest import router as rotate_manifest_router
from fetch_revision import router as fetch_revision_router
from compact_threshold import router as compact_threshold_router
from publish_threshold import router as publish_threshold_router
from prune_record import router as prune_record_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(publish_schedule_router)
    app.include_router(render_index_router)
    app.include_router(render_config_router)
    app.include_router(rotate_manifest_router)
    app.include_router(fetch_revision_router)
    app.include_router(compact_threshold_router)
    app.include_router(publish_threshold_router)
    app.include_router(prune_record_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
