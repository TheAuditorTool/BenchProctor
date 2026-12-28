import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from tenant_provision import router as tenant_provision_router
from annotate_roster import router as annotate_roster_router
from archive_ledger import router as archive_ledger_router
from compact_digest import router as compact_digest_router
from enrich_threshold import router as enrich_threshold_router
from merge_summary import router as merge_summary_router
from audit_index import router as audit_index_router
from verify_record import router as verify_record_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(tenant_provision_router)
    app.include_router(annotate_roster_router)
    app.include_router(archive_ledger_router)
    app.include_router(compact_digest_router)
    app.include_router(enrich_threshold_router)
    app.include_router(merge_summary_router)
    app.include_router(audit_index_router)
    app.include_router(verify_record_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
