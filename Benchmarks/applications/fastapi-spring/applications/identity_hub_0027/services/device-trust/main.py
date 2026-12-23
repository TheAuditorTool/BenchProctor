import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from device_enroll import router as device_enroll_router
from summarize_bundle import router as summarize_bundle_router
from collect_ledger import router as collect_ledger_router
from compact_session import router as compact_session_router
from resolve_session import router as resolve_session_router
from prune_token import router as prune_token_router
from archive_report import router as archive_report_router
from export_session import router as export_session_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(device_enroll_router)
    app.include_router(summarize_bundle_router)
    app.include_router(collect_ledger_router)
    app.include_router(compact_session_router)
    app.include_router(resolve_session_router)
    app.include_router(prune_token_router)
    app.include_router(archive_report_router)
    app.include_router(export_session_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
