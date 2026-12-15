import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from flag_evaluate import router as flag_evaluate_router
from build_snapshot import router as build_snapshot_router
from validate_secret import router as validate_secret_router
from verify_flag import router as verify_flag_router
from resolve_ledger import router as resolve_ledger_router
from annotate_report import router as annotate_report_router
from summarize_tenant import router as summarize_tenant_router
from rotate_summary import router as rotate_summary_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(flag_evaluate_router)
    app.include_router(build_snapshot_router)
    app.include_router(validate_secret_router)
    app.include_router(verify_flag_router)
    app.include_router(resolve_ledger_router)
    app.include_router(annotate_report_router)
    app.include_router(summarize_tenant_router)
    app.include_router(rotate_summary_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
