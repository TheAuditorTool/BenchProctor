import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from subscription_manage import router as subscription_manage_router
from normalize_receipt import router as normalize_receipt_router
from reconcile_subscription import router as reconcile_subscription_router
from enrich_delivery import router as enrich_delivery_router
from build_bundle import router as build_bundle_router
from verify_digest import router as verify_digest_router
from summarize_digest import router as summarize_digest_router
from compact_profile import router as compact_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(subscription_manage_router)
api.include_router(normalize_receipt_router)
api.include_router(reconcile_subscription_router)
api.include_router(enrich_delivery_router)
api.include_router(build_bundle_router)
api.include_router(verify_digest_router)
api.include_router(summarize_digest_router)
api.include_router(compact_profile_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
