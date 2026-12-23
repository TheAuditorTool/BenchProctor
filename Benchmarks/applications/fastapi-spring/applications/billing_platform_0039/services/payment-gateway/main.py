import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payment_capture import router as payment_capture_router
from render_charge import router as render_charge_router
from reconcile_checkpoint import router as reconcile_checkpoint_router
from verify_config import router as verify_config_router
from validate_profile import router as validate_profile_router
from normalize_bundle import router as normalize_bundle_router
from enrich_summary import router as enrich_summary_router
from verify_bundle import router as verify_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(payment_capture_router)
app.include_router(render_charge_router)
app.include_router(reconcile_checkpoint_router)
app.include_router(verify_config_router)
app.include_router(validate_profile_router)
app.include_router(normalize_bundle_router)
app.include_router(enrich_summary_router)
app.include_router(verify_bundle_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
