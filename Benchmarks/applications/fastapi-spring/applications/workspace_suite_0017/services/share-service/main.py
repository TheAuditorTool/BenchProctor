import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from share_grant import router as share_grant_router
from enrich_checkpoint import router as enrich_checkpoint_router
from annotate_membership import router as annotate_membership_router
from prune_bundle import router as prune_bundle_router
from normalize_batch import router as normalize_batch_router
from load_ledger import router as load_ledger_router
from summarize_bundle import router as summarize_bundle_router
from archive_bundle import router as archive_bundle_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(share_grant_router)
    app.include_router(enrich_checkpoint_router)
    app.include_router(annotate_membership_router)
    app.include_router(prune_bundle_router)
    app.include_router(normalize_batch_router)
    app.include_router(load_ledger_router)
    app.include_router(summarize_bundle_router)
    app.include_router(archive_bundle_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
