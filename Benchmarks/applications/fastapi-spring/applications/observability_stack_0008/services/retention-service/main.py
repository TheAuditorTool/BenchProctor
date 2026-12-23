import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from retention_sweep import router as retention_sweep_router
from prune_summary import router as prune_summary_router
from enrich_report import router as enrich_report_router
from collect_schedule import router as collect_schedule_router
from annotate_alert import router as annotate_alert_router
from verify_receipt import router as verify_receipt_router
from publish_sample import router as publish_sample_router
from prune_bundle import router as prune_bundle_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(retention_sweep_router)
    app.include_router(prune_summary_router)
    app.include_router(enrich_report_router)
    app.include_router(collect_schedule_router)
    app.include_router(annotate_alert_router)
    app.include_router(verify_receipt_router)
    app.include_router(publish_sample_router)
    app.include_router(prune_bundle_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
