import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from taxonomy_tag import router as taxonomy_tag_router
from fetch_syndication import router as fetch_syndication_router
from collect_record import router as collect_record_router
from compact_schedule import router as compact_schedule_router
from summarize_threshold import router as summarize_threshold_router
from reconcile_roster import router as reconcile_roster_router
from render_revision import router as render_revision_router
from publish_digest import router as publish_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (taxonomy_tag_router, fetch_syndication_router, collect_record_router, compact_schedule_router, summarize_threshold_router, reconcile_roster_router, render_revision_router, publish_digest_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
