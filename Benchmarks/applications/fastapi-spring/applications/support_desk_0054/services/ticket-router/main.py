import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from ticket_route import router as ticket_route_router
from validate_ledger import router as validate_ledger_router
from render_bundle import router as render_bundle_router
from render_profile import router as render_profile_router
from verify_summary import router as verify_summary_router
from build_manifest import router as build_manifest_router
from summarize_survey import router as summarize_survey_router
from annotate_policy import router as annotate_policy_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(ticket_route_router)
    app.include_router(validate_ledger_router)
    app.include_router(render_bundle_router)
    app.include_router(render_profile_router)
    app.include_router(verify_summary_router)
    app.include_router(build_manifest_router)
    app.include_router(summarize_survey_router)
    app.include_router(annotate_policy_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
