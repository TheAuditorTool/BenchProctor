import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from ledger_post import router as ledger_post_router
from compact_snapshot import router as compact_snapshot_router
from compact_header import router as compact_header_router
from reconcile_summary import router as reconcile_summary_router
from verify_report import router as verify_report_router
from fetch_charge import router as fetch_charge_router
from fetch_threshold import router as fetch_threshold_router
from collect_report import router as collect_report_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(ledger_post_router)
    app.include_router(compact_snapshot_router)
    app.include_router(compact_header_router)
    app.include_router(reconcile_summary_router)
    app.include_router(verify_report_router)
    app.include_router(fetch_charge_router)
    app.include_router(fetch_threshold_router)
    app.include_router(collect_report_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
