import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from release_cut import router as release_cut_router
from enrich_release import router as enrich_release_router
from verify_roster import router as verify_roster_router
from render_artifact import router as render_artifact_router
from build_manifest import router as build_manifest_router
from render_receipt import router as render_receipt_router
from format_header import router as format_header_router
from normalize_policy import router as normalize_policy_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(release_cut_router)
    app.include_router(enrich_release_router)
    app.include_router(verify_roster_router)
    app.include_router(render_artifact_router)
    app.include_router(build_manifest_router)
    app.include_router(render_receipt_router)
    app.include_router(format_header_router)
    app.include_router(normalize_policy_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
