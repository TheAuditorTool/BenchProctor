import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from asset_upload import router as asset_upload_router
from validate_threshold import router as validate_threshold_router
from collect_bundle import router as collect_bundle_router
from load_record import router as load_record_router
from compact_window import router as compact_window_router
from rotate_policy import router as rotate_policy_router
from build_profile import router as build_profile_router
from validate_bundle import router as validate_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(asset_upload_router)
api.include_router(validate_threshold_router)
api.include_router(collect_bundle_router)
api.include_router(load_record_router)
api.include_router(compact_window_router)
api.include_router(rotate_policy_router)
api.include_router(build_profile_router)
api.include_router(validate_bundle_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
