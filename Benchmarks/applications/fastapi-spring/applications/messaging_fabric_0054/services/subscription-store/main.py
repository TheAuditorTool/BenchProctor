import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from subscription_manage import router as subscription_manage_router
from resolve_message import router as resolve_message_router
from rotate_record import router as rotate_record_router
from enrich_schedule import router as enrich_schedule_router
from enrich_digest import router as enrich_digest_router
from validate_manifest import router as validate_manifest_router
from export_report import router as export_report_router
from publish_record import router as publish_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(subscription_manage_router)
app.include_router(resolve_message_router)
app.include_router(rotate_record_router)
app.include_router(enrich_schedule_router)
app.include_router(enrich_digest_router)
app.include_router(validate_manifest_router)
app.include_router(export_report_router)
app.include_router(publish_record_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
