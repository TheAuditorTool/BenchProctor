import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from job_schedule import router as job_schedule_router
from validate_batch import router as validate_batch_router
from export_manifest import router as export_manifest_router
from audit_snapshot import router as audit_snapshot_router
from render_header import router as render_header_router
from enrich_tenant import router as enrich_tenant_router
from fetch_checkpoint import router as fetch_checkpoint_router
from publish_profile import router as publish_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(job_schedule_router)
api.include_router(validate_batch_router)
api.include_router(export_manifest_router)
api.include_router(audit_snapshot_router)
api.include_router(render_header_router)
api.include_router(enrich_tenant_router)
api.include_router(fetch_checkpoint_router)
api.include_router(publish_profile_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
