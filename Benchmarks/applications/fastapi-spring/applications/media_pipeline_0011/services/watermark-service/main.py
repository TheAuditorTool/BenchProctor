import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from watermark_apply import router as watermark_apply_router
from build_profile import router as build_profile_router
from render_asset import router as render_asset_router
from merge_window import router as merge_window_router
from enrich_rendition import router as enrich_rendition_router
from compact_ledger import router as compact_ledger_router
from format_config import router as format_config_router
from load_digest import router as load_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(watermark_apply_router)
api.include_router(build_profile_router)
api.include_router(render_asset_router)
api.include_router(merge_window_router)
api.include_router(enrich_rendition_router)
api.include_router(compact_ledger_router)
api.include_router(format_config_router)
api.include_router(load_digest_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
