import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from audit_append import router as audit_append_router
from load_ledger import router as load_ledger_router
from enrich_ledger import router as enrich_ledger_router
from compact_report import router as compact_report_router
from load_policy import router as load_policy_router
from load_threshold import router as load_threshold_router
from enrich_snapshot import router as enrich_snapshot_router
from format_threshold import router as format_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(audit_append_router)
app.include_router(load_ledger_router)
app.include_router(enrich_ledger_router)
app.include_router(compact_report_router)
app.include_router(load_policy_router)
app.include_router(load_threshold_router)
app.include_router(enrich_snapshot_router)
app.include_router(format_threshold_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
