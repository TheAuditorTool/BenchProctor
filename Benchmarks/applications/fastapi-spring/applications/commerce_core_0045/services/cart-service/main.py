import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from cart_update import router as cart_update_router
from export_fulfillment import router as export_fulfillment_router
from validate_manifest import router as validate_manifest_router
from render_config import router as render_config_router
from audit_bundle import router as audit_bundle_router
from resolve_ledger import router as resolve_ledger_router
from compact_policy import router as compact_policy_router
from normalize_config import router as normalize_config_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(cart_update_router)
app.include_router(export_fulfillment_router)
app.include_router(validate_manifest_router)
app.include_router(render_config_router)
app.include_router(audit_bundle_router)
app.include_router(resolve_ledger_router)
app.include_router(compact_policy_router)
app.include_router(normalize_config_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
