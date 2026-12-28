import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from thumbnail_render import router as thumbnail_render_router
from build_roster import router as build_roster_router
from rotate_asset import router as rotate_asset_router
from resolve_stream import router as resolve_stream_router
from export_stream import router as export_stream_router
from rotate_stream import router as rotate_stream_router
from export_config import router as export_config_router
from compact_window import router as compact_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(thumbnail_render_router)
api.include_router(build_roster_router)
api.include_router(rotate_asset_router)
api.include_router(resolve_stream_router)
api.include_router(export_stream_router)
api.include_router(rotate_stream_router)
api.include_router(export_config_router)
api.include_router(compact_window_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
