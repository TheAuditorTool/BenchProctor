import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from digest_roll import router as digest_roll_router
from publish_threshold import router as publish_threshold_router
from build_manifest import router as build_manifest_router
from reconcile_subscription import router as reconcile_subscription_router
from audit_index import router as audit_index_router
from resolve_schedule import router as resolve_schedule_router
from load_ledger import router as load_ledger_router
from build_delivery import router as build_delivery_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(digest_roll_router)
    app.include_router(publish_threshold_router)
    app.include_router(build_manifest_router)
    app.include_router(reconcile_subscription_router)
    app.include_router(audit_index_router)
    app.include_router(resolve_schedule_router)
    app.include_router(load_ledger_router)
    app.include_router(build_delivery_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
