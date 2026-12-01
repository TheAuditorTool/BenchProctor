import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payload_transform import router as payload_transform_router
from summarize_threshold import router as summarize_threshold_router
from validate_webhook import router as validate_webhook_router
from build_window import router as build_window_router
from prune_partner import router as prune_partner_router
from prune_schedule import router as prune_schedule_router
from format_profile import router as format_profile_router
from fetch_webhook import router as fetch_webhook_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(payload_transform_router)
app.include_router(summarize_threshold_router)
app.include_router(validate_webhook_router)
app.include_router(build_window_router)
app.include_router(prune_partner_router)
app.include_router(prune_schedule_router)
app.include_router(format_profile_router)
app.include_router(fetch_webhook_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
