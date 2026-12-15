import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from attachment_store import router as attachment_store_router
from archive_index import router as archive_index_router
from fetch_profile import router as fetch_profile_router
from validate_bundle import router as validate_bundle_router
from rotate_batch import router as rotate_batch_router
from prune_policy import router as prune_policy_router
from publish_schedule import router as publish_schedule_router
from validate_checkpoint import router as validate_checkpoint_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(attachment_store_router)
    app.include_router(archive_index_router)
    app.include_router(fetch_profile_router)
    app.include_router(validate_bundle_router)
    app.include_router(rotate_batch_router)
    app.include_router(prune_policy_router)
    app.include_router(publish_schedule_router)
    app.include_router(validate_checkpoint_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
