import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payload_transform import router as payload_transform_router
from compact_bundle import router as compact_bundle_router
from reconcile_header import router as reconcile_header_router
from archive_profile import router as archive_profile_router
from export_config import router as export_config_router
from build_profile import router as build_profile_router
from normalize_schedule import router as normalize_schedule_router
from build_index import router as build_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(payload_transform_router)
api.include_router(compact_bundle_router)
api.include_router(reconcile_header_router)
api.include_router(archive_profile_router)
api.include_router(export_config_router)
api.include_router(build_profile_router)
api.include_router(normalize_schedule_router)
api.include_router(build_index_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
