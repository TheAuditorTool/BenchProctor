import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from fx_convert import router as fx_convert_router
from summarize_record import router as summarize_record_router
from verify_manifest import router as verify_manifest_router
from validate_policy import router as validate_policy_router
from audit_checkpoint import router as audit_checkpoint_router
from enrich_mandate import router as enrich_mandate_router
from summarize_header import router as summarize_header_router
from reconcile_report import router as reconcile_report_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (fx_convert_router, summarize_record_router, verify_manifest_router, validate_policy_router, audit_checkpoint_router, enrich_mandate_router, summarize_header_router, reconcile_report_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
