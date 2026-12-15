import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from consent_record import router as consent_record_router
from reconcile_consent import router as reconcile_consent_router
from annotate_consent import router as annotate_consent_router
from archive_window import router as archive_window_router
from audit_config import router as audit_config_router
from enrich_policy import router as enrich_policy_router
from format_profile import router as format_profile_router
from format_report import router as format_report_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (consent_record_router, reconcile_consent_router, annotate_consent_router, archive_window_router, audit_config_router, enrich_policy_router, format_profile_router, format_report_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
