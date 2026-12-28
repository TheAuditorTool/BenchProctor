import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from quota_enforce import router as quota_enforce_router
from validate_receipt import router as validate_receipt_router
from archive_manifest import router as archive_manifest_router
from compact_summary import router as compact_summary_router
from render_quota import router as render_quota_router
from verify_bundle import router as verify_bundle_router
from validate_quota import router as validate_quota_router
from collect_record import router as collect_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(quota_enforce_router)
api.include_router(validate_receipt_router)
api.include_router(archive_manifest_router)
api.include_router(compact_summary_router)
api.include_router(render_quota_router)
api.include_router(verify_bundle_router)
api.include_router(validate_quota_router)
api.include_router(collect_record_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
