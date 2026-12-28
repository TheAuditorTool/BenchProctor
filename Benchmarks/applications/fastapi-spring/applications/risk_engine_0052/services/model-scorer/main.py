import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from model_apply import router as model_apply_router
from build_threshold import router as build_threshold_router
from merge_report import router as merge_report_router
from summarize_schedule import router as summarize_schedule_router
from build_roster import router as build_roster_router
from merge_threshold import router as merge_threshold_router
from audit_roster import router as audit_roster_router
from archive_ledger import router as archive_ledger_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(model_apply_router)
    app.include_router(build_threshold_router)
    app.include_router(merge_report_router)
    app.include_router(summarize_schedule_router)
    app.include_router(build_roster_router)
    app.include_router(merge_threshold_router)
    app.include_router(audit_roster_router)
    app.include_router(archive_ledger_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
