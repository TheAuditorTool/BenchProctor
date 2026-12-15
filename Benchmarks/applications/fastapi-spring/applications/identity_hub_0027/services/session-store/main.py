import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from session_create import router as session_create_router
from fetch_record import router as fetch_record_router
from archive_threshold import router as archive_threshold_router
from resolve_snapshot import router as resolve_snapshot_router
from merge_digest import router as merge_digest_router
from resolve_schedule import router as resolve_schedule_router
from archive_snapshot import router as archive_snapshot_router
from validate_consent import router as validate_consent_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(session_create_router)
app.include_router(fetch_record_router)
app.include_router(archive_threshold_router)
app.include_router(resolve_snapshot_router)
app.include_router(merge_digest_router)
app.include_router(resolve_schedule_router)
app.include_router(archive_snapshot_router)
app.include_router(validate_consent_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
