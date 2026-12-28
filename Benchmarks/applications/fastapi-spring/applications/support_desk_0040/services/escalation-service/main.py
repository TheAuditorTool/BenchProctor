import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from escalation_raise import router as escalation_raise_router
from resolve_checkpoint import router as resolve_checkpoint_router
from resolve_bundle import router as resolve_bundle_router
from validate_macro import router as validate_macro_router
from annotate_config import router as annotate_config_router
from normalize_manifest import router as normalize_manifest_router
from resolve_digest import router as resolve_digest_router
from validate_header import router as validate_header_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(escalation_raise_router)
    app.include_router(resolve_checkpoint_router)
    app.include_router(resolve_bundle_router)
    app.include_router(validate_macro_router)
    app.include_router(annotate_config_router)
    app.include_router(normalize_manifest_router)
    app.include_router(resolve_digest_router)
    app.include_router(validate_header_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
