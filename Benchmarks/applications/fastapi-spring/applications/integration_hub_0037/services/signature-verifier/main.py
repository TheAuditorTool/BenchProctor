import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from signature_verify import router as signature_verify_router
from export_digest import router as export_digest_router
from compact_checkpoint import router as compact_checkpoint_router
from enrich_bundle import router as enrich_bundle_router
from export_partner import router as export_partner_router
from render_record import router as render_record_router
from format_profile import router as format_profile_router
from resolve_webhook import router as resolve_webhook_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (signature_verify_router, export_digest_router, compact_checkpoint_router, enrich_bundle_router, export_partner_router, render_record_router, format_profile_router, resolve_webhook_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
