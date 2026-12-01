import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from ledger_post import router as ledger_post_router
from export_record import router as export_record_router
from reconcile_invoice import router as reconcile_invoice_router
from merge_ledger import router as merge_ledger_router
from format_record import router as format_record_router
from verify_window import router as verify_window_router
from verify_charge import router as verify_charge_router
from resolve_roster import router as resolve_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(ledger_post_router)
app.include_router(export_record_router)
app.include_router(reconcile_invoice_router)
app.include_router(merge_ledger_router)
app.include_router(format_record_router)
app.include_router(verify_window_router)
app.include_router(verify_charge_router)
app.include_router(resolve_roster_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
