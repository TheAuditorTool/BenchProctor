import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from device_enroll import router as device_enroll_router
from validate_threshold import router as validate_threshold_router
from render_receipt import router as render_receipt_router
from reconcile_digest import router as reconcile_digest_router
from audit_digest import router as audit_digest_router
from export_device import router as export_device_router
from summarize_record import router as summarize_record_router
from summarize_consent import router as summarize_consent_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (device_enroll_router, validate_threshold_router, render_receipt_router, reconcile_digest_router, audit_digest_router, export_device_router, summarize_record_router, summarize_consent_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
