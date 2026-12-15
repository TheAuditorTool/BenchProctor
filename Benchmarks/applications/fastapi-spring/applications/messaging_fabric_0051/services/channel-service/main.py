import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from channel_provision import router as channel_provision_router
from rotate_snapshot import router as rotate_snapshot_router
from summarize_threshold import router as summarize_threshold_router
from fetch_bundle import router as fetch_bundle_router
from summarize_record import router as summarize_record_router
from enrich_header import router as enrich_header_router
from annotate_ledger import router as annotate_ledger_router
from fetch_schedule import router as fetch_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(channel_provision_router)
app.include_router(rotate_snapshot_router)
app.include_router(summarize_threshold_router)
app.include_router(fetch_bundle_router)
app.include_router(summarize_record_router)
app.include_router(enrich_header_router)
app.include_router(annotate_ledger_router)
app.include_router(fetch_schedule_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
