import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rollback_trigger import router as rollback_trigger_router
from build_roster import router as build_roster_router
from rotate_bundle import router as rotate_bundle_router
from archive_artifact import router as archive_artifact_router
from export_roster import router as export_roster_router
from validate_receipt import router as validate_receipt_router
from resolve_digest import router as resolve_digest_router
from format_threshold import router as format_threshold_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(rollback_trigger_router)
    app.include_router(build_roster_router)
    app.include_router(rotate_bundle_router)
    app.include_router(archive_artifact_router)
    app.include_router(export_roster_router)
    app.include_router(validate_receipt_router)
    app.include_router(resolve_digest_router)
    app.include_router(format_threshold_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
