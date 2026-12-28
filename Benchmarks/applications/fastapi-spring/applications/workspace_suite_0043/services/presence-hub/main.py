import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from presence_track import router as presence_track_router
from fetch_header import router as fetch_header_router
from fetch_summary import router as fetch_summary_router
from audit_profile import router as audit_profile_router
from summarize_manifest import router as summarize_manifest_router
from build_window import router as build_window_router
from archive_receipt import router as archive_receipt_router
from collect_index import router as collect_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (presence_track_router, fetch_header_router, fetch_summary_router, audit_profile_router, summarize_manifest_router, build_window_router, archive_receipt_router, collect_index_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
