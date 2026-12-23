import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rule_evaluate import router as rule_evaluate_router
from annotate_decision import router as annotate_decision_router
from format_schedule import router as format_schedule_router
from resolve_checkpoint import router as resolve_checkpoint_router
from enrich_threshold import router as enrich_threshold_router
from annotate_manifest import router as annotate_manifest_router
from audit_batch import router as audit_batch_router
from compact_config import router as compact_config_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(rule_evaluate_router)
    app.include_router(annotate_decision_router)
    app.include_router(format_schedule_router)
    app.include_router(resolve_checkpoint_router)
    app.include_router(enrich_threshold_router)
    app.include_router(annotate_manifest_router)
    app.include_router(audit_batch_router)
    app.include_router(compact_config_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
