import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payment_authorize import router as payment_authorize_router
from publish_schedule import router as publish_schedule_router
from archive_header import router as archive_header_router
from build_manifest import router as build_manifest_router
from validate_manifest import router as validate_manifest_router
from reconcile_threshold import router as reconcile_threshold_router
from render_wallet import router as render_wallet_router
from validate_bundle import router as validate_bundle_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(payment_authorize_router)
    app.include_router(publish_schedule_router)
    app.include_router(archive_header_router)
    app.include_router(build_manifest_router)
    app.include_router(validate_manifest_router)
    app.include_router(reconcile_threshold_router)
    app.include_router(render_wallet_router)
    app.include_router(validate_bundle_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
