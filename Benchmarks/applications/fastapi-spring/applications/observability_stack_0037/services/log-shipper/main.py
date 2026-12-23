import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from log_ship import router as log_ship_router
from prune_summary import router as prune_summary_router
from prune_record import router as prune_record_router
from build_receipt import router as build_receipt_router
from reconcile_ledger import router as reconcile_ledger_router
from summarize_threshold import router as summarize_threshold_router
from collect_metric import router as collect_metric_router
from audit_receipt import router as audit_receipt_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(log_ship_router)
    app.include_router(prune_summary_router)
    app.include_router(prune_record_router)
    app.include_router(build_receipt_router)
    app.include_router(reconcile_ledger_router)
    app.include_router(summarize_threshold_router)
    app.include_router(collect_metric_router)
    app.include_router(audit_receipt_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
