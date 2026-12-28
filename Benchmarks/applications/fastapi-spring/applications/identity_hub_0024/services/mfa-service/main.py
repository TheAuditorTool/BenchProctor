import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from mfa_verify import router as mfa_verify_router
from normalize_checkpoint import router as normalize_checkpoint_router
from build_roster import router as build_roster_router
from format_profile import router as format_profile_router
from resolve_manifest import router as resolve_manifest_router
from build_index import router as build_index_router
from reconcile_profile import router as reconcile_profile_router
from export_threshold import router as export_threshold_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(mfa_verify_router)
    app.include_router(normalize_checkpoint_router)
    app.include_router(build_roster_router)
    app.include_router(format_profile_router)
    app.include_router(resolve_manifest_router)
    app.include_router(build_index_router)
    app.include_router(reconcile_profile_router)
    app.include_router(export_threshold_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
