import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from metadata_index import router as metadata_index_router
from verify_threshold import router as verify_threshold_router
from rotate_snapshot import router as rotate_snapshot_router
from export_window import router as export_window_router
from load_report import router as load_report_router
from export_profile import router as export_profile_router
from fetch_digest import router as fetch_digest_router
from resolve_digest import router as resolve_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(metadata_index_router)
app.include_router(verify_threshold_router)
app.include_router(rotate_snapshot_router)
app.include_router(export_window_router)
app.include_router(load_report_router)
app.include_router(export_profile_router)
app.include_router(fetch_digest_router)
app.include_router(resolve_digest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
