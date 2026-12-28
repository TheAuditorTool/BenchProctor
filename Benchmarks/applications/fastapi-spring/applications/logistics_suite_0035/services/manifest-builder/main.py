import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from manifest_build import router as manifest_build_router
from verify_roster import router as verify_roster_router
from reconcile_manifest import router as reconcile_manifest_router
from prune_profile import router as prune_profile_router
from reconcile_shipment import router as reconcile_shipment_router
from archive_ledger import router as archive_ledger_router
from reconcile_profile import router as reconcile_profile_router
from audit_policy import router as audit_policy_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(manifest_build_router)
    app.include_router(verify_roster_router)
    app.include_router(reconcile_manifest_router)
    app.include_router(prune_profile_router)
    app.include_router(reconcile_shipment_router)
    app.include_router(archive_ledger_router)
    app.include_router(reconcile_profile_router)
    app.include_router(audit_policy_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
