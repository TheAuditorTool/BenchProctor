import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from activity_stream import router as activity_stream_router
from audit_report import router as audit_report_router
from compact_record import router as compact_record_router
from normalize_policy import router as normalize_policy_router
from rotate_record import router as rotate_record_router
from load_ledger import router as load_ledger_router
from reconcile_threshold import router as reconcile_threshold_router
from format_membership import router as format_membership_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(activity_stream_router)
app.include_router(audit_report_router)
app.include_router(compact_record_router)
app.include_router(normalize_policy_router)
app.include_router(rotate_record_router)
app.include_router(load_ledger_router)
app.include_router(reconcile_threshold_router)
app.include_router(format_membership_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
