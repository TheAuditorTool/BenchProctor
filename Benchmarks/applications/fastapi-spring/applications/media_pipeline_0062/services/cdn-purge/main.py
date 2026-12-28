import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from cdn_purge import router as cdn_purge_router
from resolve_index import router as resolve_index_router
from export_threshold import router as export_threshold_router
from prune_profile import router as prune_profile_router
from fetch_rendition import router as fetch_rendition_router
from summarize_profile import router as summarize_profile_router
from prune_ledger import router as prune_ledger_router
from load_threshold import router as load_threshold_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(cdn_purge_router)
    app.include_router(resolve_index_router)
    app.include_router(export_threshold_router)
    app.include_router(prune_profile_router)
    app.include_router(fetch_rendition_router)
    app.include_router(summarize_profile_router)
    app.include_router(prune_ledger_router)
    app.include_router(load_threshold_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
