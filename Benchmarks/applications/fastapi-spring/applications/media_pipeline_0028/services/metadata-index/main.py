import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from metadata_index import router as metadata_index_router
from collect_stream import router as collect_stream_router
from format_stream import router as format_stream_router
from format_schedule import router as format_schedule_router
from summarize_asset import router as summarize_asset_router
from summarize_index import router as summarize_index_router
from reconcile_roster import router as reconcile_roster_router
from archive_caption import router as archive_caption_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(metadata_index_router)
    app.include_router(collect_stream_router)
    app.include_router(format_stream_router)
    app.include_router(format_schedule_router)
    app.include_router(summarize_asset_router)
    app.include_router(summarize_index_router)
    app.include_router(reconcile_roster_router)
    app.include_router(archive_caption_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
