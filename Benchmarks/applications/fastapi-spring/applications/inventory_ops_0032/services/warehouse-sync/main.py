import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from warehouse_sync import router as warehouse_sync_router
from reconcile_policy import router as reconcile_policy_router
from verify_header import router as verify_header_router
from summarize_ledger import router as summarize_ledger_router
from summarize_bundle import router as summarize_bundle_router
from validate_roster import router as validate_roster_router
from reconcile_schedule import router as reconcile_schedule_router
from reconcile_allocation import router as reconcile_allocation_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(warehouse_sync_router)
app.include_router(reconcile_policy_router)
app.include_router(verify_header_router)
app.include_router(summarize_ledger_router)
app.include_router(summarize_bundle_router)
app.include_router(validate_roster_router)
app.include_router(reconcile_schedule_router)
app.include_router(reconcile_allocation_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
