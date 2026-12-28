import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from sample_config import router as sample_config_router
from enrich_report import router as enrich_report_router
from audit_alert import router as audit_alert_router
from reconcile_ledger import router as reconcile_ledger_router
from normalize_trace import router as normalize_trace_router
from enrich_bundle import router as enrich_bundle_router
from merge_policy import router as merge_policy_router
from reconcile_window import router as reconcile_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(sample_config_router)
api.include_router(enrich_report_router)
api.include_router(audit_alert_router)
api.include_router(reconcile_ledger_router)
api.include_router(normalize_trace_router)
api.include_router(enrich_bundle_router)
api.include_router(merge_policy_router)
api.include_router(reconcile_window_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
