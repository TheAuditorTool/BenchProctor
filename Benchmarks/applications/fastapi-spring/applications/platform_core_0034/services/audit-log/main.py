import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from audit_append import router as audit_append_router
from validate_digest import router as validate_digest_router
from rotate_snapshot import router as rotate_snapshot_router
from validate_batch import router as validate_batch_router
from archive_ledger import router as archive_ledger_router
from format_window import router as format_window_router
from resolve_snapshot import router as resolve_snapshot_router
from resolve_secret import router as resolve_secret_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(audit_append_router)
    app.include_router(validate_digest_router)
    app.include_router(rotate_snapshot_router)
    app.include_router(validate_batch_router)
    app.include_router(archive_ledger_router)
    app.include_router(format_window_router)
    app.include_router(resolve_snapshot_router)
    app.include_router(resolve_secret_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
