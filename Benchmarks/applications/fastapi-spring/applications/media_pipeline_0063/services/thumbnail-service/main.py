import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from thumbnail_render import router as thumbnail_render_router
from compact_manifest import router as compact_manifest_router
from prune_config import router as prune_config_router
from summarize_manifest import router as summarize_manifest_router
from build_checkpoint import router as build_checkpoint_router
from load_stream import router as load_stream_router
from build_policy import router as build_policy_router
from enrich_caption import router as enrich_caption_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(thumbnail_render_router)
app.include_router(compact_manifest_router)
app.include_router(prune_config_router)
app.include_router(summarize_manifest_router)
app.include_router(build_checkpoint_router)
app.include_router(load_stream_router)
app.include_router(build_policy_router)
app.include_router(enrich_caption_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
