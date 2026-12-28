import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from watermark_apply import router as watermark_apply_router
from build_rendition import router as build_rendition_router
from fetch_rendition import router as fetch_rendition_router
from publish_snapshot import router as publish_snapshot_router
from build_schedule import router as build_schedule_router
from enrich_index import router as enrich_index_router
from load_threshold import router as load_threshold_router
from merge_schedule import router as merge_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (watermark_apply_router, build_rendition_router, fetch_rendition_router, publish_snapshot_router, build_schedule_router, enrich_index_router, load_threshold_router, merge_schedule_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
