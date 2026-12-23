import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from deploy_run import router as deploy_run_router
from reconcile_receipt import router as reconcile_receipt_router
from audit_ledger import router as audit_ledger_router
from compact_manifest import router as compact_manifest_router
from merge_digest import router as merge_digest_router
from resolve_snapshot import router as resolve_snapshot_router
from collect_artifact import router as collect_artifact_router
from export_window import router as export_window_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(deploy_run_router)
    app.include_router(reconcile_receipt_router)
    app.include_router(audit_ledger_router)
    app.include_router(compact_manifest_router)
    app.include_router(merge_digest_router)
    app.include_router(resolve_snapshot_router)
    app.include_router(collect_artifact_router)
    app.include_router(export_window_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
