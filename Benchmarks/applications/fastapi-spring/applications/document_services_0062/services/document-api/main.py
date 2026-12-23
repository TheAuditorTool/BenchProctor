import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from document_upload import router as document_upload_router
from build_config import router as build_config_router
from publish_report import router as publish_report_router
from audit_threshold import router as audit_threshold_router
from enrich_manifest import router as enrich_manifest_router
from export_snapshot import router as export_snapshot_router
from merge_attachment import router as merge_attachment_router
from archive_threshold import router as archive_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(document_upload_router)
api.include_router(build_config_router)
api.include_router(publish_report_router)
api.include_router(audit_threshold_router)
api.include_router(enrich_manifest_router)
api.include_router(export_snapshot_router)
api.include_router(merge_attachment_router)
api.include_router(archive_threshold_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
