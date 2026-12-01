import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rollback_trigger import router as rollback_trigger_router
from load_window import router as load_window_router
from publish_header import router as publish_header_router
from verify_header import router as verify_header_router
from merge_digest import router as merge_digest_router
from validate_threshold import router as validate_threshold_router
from archive_bundle import router as archive_bundle_router
from compact_index import router as compact_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(rollback_trigger_router)
app.include_router(load_window_router)
app.include_router(publish_header_router)
app.include_router(verify_header_router)
app.include_router(merge_digest_router)
app.include_router(validate_threshold_router)
app.include_router(archive_bundle_router)
app.include_router(compact_index_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
