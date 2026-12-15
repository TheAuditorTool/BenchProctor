import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from redaction_apply import router as redaction_apply_router
from validate_redaction import router as validate_redaction_router
from verify_report import router as verify_report_router
from format_batch import router as format_batch_router
from export_snapshot import router as export_snapshot_router
from enrich_schedule import router as enrich_schedule_router
from prune_profile import router as prune_profile_router
from reconcile_ledger import router as reconcile_ledger_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(redaction_apply_router)
    app.include_router(validate_redaction_router)
    app.include_router(verify_report_router)
    app.include_router(format_batch_router)
    app.include_router(export_snapshot_router)
    app.include_router(enrich_schedule_router)
    app.include_router(prune_profile_router)
    app.include_router(reconcile_ledger_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
