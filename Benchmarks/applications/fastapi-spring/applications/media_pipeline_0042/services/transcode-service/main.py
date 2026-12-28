import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from transcode_job import router as transcode_job_router
from resolve_caption import router as resolve_caption_router
from compact_roster import router as compact_roster_router
from export_header import router as export_header_router
from enrich_caption import router as enrich_caption_router
from rotate_snapshot import router as rotate_snapshot_router
from export_rendition import router as export_rendition_router
from normalize_asset import router as normalize_asset_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (transcode_job_router, resolve_caption_router, compact_roster_router, export_header_router, enrich_caption_router, rotate_snapshot_router, export_rendition_router, normalize_asset_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
