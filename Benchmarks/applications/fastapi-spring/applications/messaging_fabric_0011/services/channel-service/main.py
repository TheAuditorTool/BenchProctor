import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from channel_provision import router as channel_provision_router
from normalize_message import router as normalize_message_router
from load_record import router as load_record_router
from fetch_subscription import router as fetch_subscription_router
from fetch_schedule import router as fetch_schedule_router
from validate_delivery import router as validate_delivery_router
from build_schedule import router as build_schedule_router
from compact_message import router as compact_message_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (channel_provision_router, normalize_message_router, load_record_router, fetch_subscription_router, fetch_schedule_router, validate_delivery_router, build_schedule_router, compact_message_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
