import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from alert_triage import router as alert_triage_router
from export_schedule import router as export_schedule_router
from build_digest import router as build_digest_router
from archive_snapshot import router as archive_snapshot_router
from archive_threshold import router as archive_threshold_router
from validate_bundle import router as validate_bundle_router
from build_manifest import router as build_manifest_router
from render_digest import router as render_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(alert_triage_router)
app.include_router(export_schedule_router)
app.include_router(build_digest_router)
app.include_router(archive_snapshot_router)
app.include_router(archive_threshold_router)
app.include_router(validate_bundle_router)
app.include_router(build_manifest_router)
app.include_router(render_digest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
