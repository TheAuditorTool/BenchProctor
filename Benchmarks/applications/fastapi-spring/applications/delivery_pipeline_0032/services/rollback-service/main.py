import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rollback_trigger import router as rollback_trigger_router
from collect_batch import router as collect_batch_router
from collect_threshold import router as collect_threshold_router
from load_canary import router as load_canary_router
from compact_approval import router as compact_approval_router
from verify_threshold import router as verify_threshold_router
from verify_snapshot import router as verify_snapshot_router
from audit_schedule import router as audit_schedule_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(rollback_trigger_router)
    app.include_router(collect_batch_router)
    app.include_router(collect_threshold_router)
    app.include_router(load_canary_router)
    app.include_router(compact_approval_router)
    app.include_router(verify_threshold_router)
    app.include_router(verify_snapshot_router)
    app.include_router(audit_schedule_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
