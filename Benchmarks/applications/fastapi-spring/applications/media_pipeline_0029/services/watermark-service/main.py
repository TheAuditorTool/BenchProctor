import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from watermark_apply import router as watermark_apply_router
from export_profile import router as export_profile_router
from format_profile import router as format_profile_router
from load_report import router as load_report_router
from reconcile_threshold import router as reconcile_threshold_router
from resolve_config import router as resolve_config_router
from prune_config import router as prune_config_router
from fetch_config import router as fetch_config_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(watermark_apply_router)
api.include_router(export_profile_router)
api.include_router(format_profile_router)
api.include_router(load_report_router)
api.include_router(reconcile_threshold_router)
api.include_router(resolve_config_router)
api.include_router(prune_config_router)
api.include_router(fetch_config_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
