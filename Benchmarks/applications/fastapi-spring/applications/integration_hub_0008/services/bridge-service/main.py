import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from queue_bridge import router as queue_bridge_router
from validate_index import router as validate_index_router
from fetch_summary import router as fetch_summary_router
from enrich_bundle import router as enrich_bundle_router
from compact_manifest import router as compact_manifest_router
from render_report import router as render_report_router
from archive_roster import router as archive_roster_router
from load_digest import router as load_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(queue_bridge_router)
app.include_router(validate_index_router)
app.include_router(fetch_summary_router)
app.include_router(enrich_bundle_router)
app.include_router(compact_manifest_router)
app.include_router(render_report_router)
app.include_router(archive_roster_router)
app.include_router(load_digest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
