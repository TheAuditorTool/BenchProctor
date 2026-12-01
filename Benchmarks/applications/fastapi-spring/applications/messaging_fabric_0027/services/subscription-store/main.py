import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from subscription_manage import router as subscription_manage_router
from prune_delivery import router as prune_delivery_router
from archive_delivery import router as archive_delivery_router
from merge_policy import router as merge_policy_router
from normalize_header import router as normalize_header_router
from format_ledger import router as format_ledger_router
from merge_receipt import router as merge_receipt_router
from audit_delivery import router as audit_delivery_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(subscription_manage_router)
app.include_router(prune_delivery_router)
app.include_router(archive_delivery_router)
app.include_router(merge_policy_router)
app.include_router(normalize_header_router)
app.include_router(format_ledger_router)
app.include_router(merge_receipt_router)
app.include_router(audit_delivery_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
