import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from partner_register import router as partner_register_router
from merge_batch import router as merge_batch_router
from load_record import router as load_record_router
from audit_batch import router as audit_batch_router
from verify_receipt import router as verify_receipt_router
from load_manifest import router as load_manifest_router
from resolve_window import router as resolve_window_router
from reconcile_connector import router as reconcile_connector_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(partner_register_router)
app.include_router(merge_batch_router)
app.include_router(load_record_router)
app.include_router(audit_batch_router)
app.include_router(verify_receipt_router)
app.include_router(load_manifest_router)
app.include_router(resolve_window_router)
app.include_router(reconcile_connector_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
