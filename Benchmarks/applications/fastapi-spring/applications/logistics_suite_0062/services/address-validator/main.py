import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from address_validate import router as address_validate_router
from resolve_schedule import router as resolve_schedule_router
from reconcile_summary import router as reconcile_summary_router
from resolve_batch import router as resolve_batch_router
from resolve_ledger import router as resolve_ledger_router
from audit_config import router as audit_config_router
from resolve_carrier import router as resolve_carrier_router
from merge_roster import router as merge_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(address_validate_router)
api.include_router(resolve_schedule_router)
api.include_router(reconcile_summary_router)
api.include_router(resolve_batch_router)
api.include_router(resolve_ledger_router)
api.include_router(audit_config_router)
api.include_router(resolve_carrier_router)
api.include_router(merge_roster_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
