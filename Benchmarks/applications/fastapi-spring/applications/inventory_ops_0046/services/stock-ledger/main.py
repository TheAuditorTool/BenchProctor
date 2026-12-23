import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from stock_adjust import router as stock_adjust_router
from archive_summary import router as archive_summary_router
from export_window import router as export_window_router
from audit_roster import router as audit_roster_router
from verify_digest import router as verify_digest_router
from reconcile_checkpoint import router as reconcile_checkpoint_router
from resolve_allocation import router as resolve_allocation_router
from summarize_report import router as summarize_report_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(stock_adjust_router)
api.include_router(archive_summary_router)
api.include_router(export_window_router)
api.include_router(audit_roster_router)
api.include_router(verify_digest_router)
api.include_router(reconcile_checkpoint_router)
api.include_router(resolve_allocation_router)
api.include_router(summarize_report_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
