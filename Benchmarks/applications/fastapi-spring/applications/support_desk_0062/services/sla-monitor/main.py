import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from sla_check import router as sla_check_router
from resolve_escalation import router as resolve_escalation_router
from audit_receipt import router as audit_receipt_router
from load_receipt import router as load_receipt_router
from build_manifest import router as build_manifest_router
from normalize_macro import router as normalize_macro_router
from export_bundle import router as export_bundle_router
from merge_bundle import router as merge_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(sla_check_router)
app.include_router(resolve_escalation_router)
app.include_router(audit_receipt_router)
app.include_router(load_receipt_router)
app.include_router(build_manifest_router)
app.include_router(normalize_macro_router)
app.include_router(export_bundle_router)
app.include_router(merge_bundle_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
