import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from field_mapping import router as field_mapping_router
from build_digest import router as build_digest_router
from export_record import router as export_record_router
from fetch_schedule import router as fetch_schedule_router
from export_report import router as export_report_router
from annotate_mapping import router as annotate_mapping_router
from collect_profile import router as collect_profile_router
from resolve_schedule import router as resolve_schedule_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(field_mapping_router)
    app.include_router(build_digest_router)
    app.include_router(export_record_router)
    app.include_router(fetch_schedule_router)
    app.include_router(export_report_router)
    app.include_router(annotate_mapping_router)
    app.include_router(collect_profile_router)
    app.include_router(resolve_schedule_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
