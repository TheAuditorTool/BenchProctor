import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from screening_run import router as screening_run_router
from resolve_digest import router as resolve_digest_router
from compact_decision import router as compact_decision_router
from summarize_batch import router as summarize_batch_router
from format_threshold import router as format_threshold_router
from rotate_rule import router as rotate_rule_router
from resolve_roster import router as resolve_roster_router
from prune_manifest import router as prune_manifest_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(screening_run_router)
    app.include_router(resolve_digest_router)
    app.include_router(compact_decision_router)
    app.include_router(summarize_batch_router)
    app.include_router(format_threshold_router)
    app.include_router(rotate_rule_router)
    app.include_router(resolve_roster_router)
    app.include_router(prune_manifest_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
