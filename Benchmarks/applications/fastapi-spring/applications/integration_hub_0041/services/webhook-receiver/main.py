import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from webhook_accept import router as webhook_accept_router
from load_schedule import router as load_schedule_router
from prune_record import router as prune_record_router
from validate_threshold import router as validate_threshold_router
from compact_manifest import router as compact_manifest_router
from validate_digest import router as validate_digest_router
from summarize_record import router as summarize_record_router
from render_webhook import router as render_webhook_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (webhook_accept_router, load_schedule_router, prune_record_router, validate_threshold_router, compact_manifest_router, validate_digest_router, summarize_record_router, render_webhook_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
