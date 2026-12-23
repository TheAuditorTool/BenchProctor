import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from escalation_raise import router as escalation_raise_router
from compact_threshold import router as compact_threshold_router
from load_header import router as load_header_router
from audit_header import router as audit_header_router
from load_batch import router as load_batch_router
from verify_policy import router as verify_policy_router
from validate_summary import router as validate_summary_router
from reconcile_survey import router as reconcile_survey_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(escalation_raise_router)
app.include_router(compact_threshold_router)
app.include_router(load_header_router)
app.include_router(audit_header_router)
app.include_router(load_batch_router)
app.include_router(verify_policy_router)
app.include_router(validate_summary_router)
app.include_router(reconcile_survey_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
