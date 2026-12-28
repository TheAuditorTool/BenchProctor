import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from decision_record import router as decision_record_router
from build_window import router as build_window_router
from compact_window import router as compact_window_router
from publish_ledger import router as publish_ledger_router
from render_threshold import router as render_threshold_router
from reconcile_checkpoint import router as reconcile_checkpoint_router
from format_checkpoint import router as format_checkpoint_router
from validate_batch import router as validate_batch_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(decision_record_router)
    app.include_router(build_window_router)
    app.include_router(compact_window_router)
    app.include_router(publish_ledger_router)
    app.include_router(render_threshold_router)
    app.include_router(reconcile_checkpoint_router)
    app.include_router(format_checkpoint_router)
    app.include_router(validate_batch_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
