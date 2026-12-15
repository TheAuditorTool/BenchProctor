import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from audit_append import router as audit_append_router
from prune_profile import router as prune_profile_router
from load_manifest import router as load_manifest_router
from rotate_header import router as rotate_header_router
from render_ledger import router as render_ledger_router
from export_secret import router as export_secret_router
from enrich_tenant import router as enrich_tenant_router
from audit_batch import router as audit_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (audit_append_router, prune_profile_router, load_manifest_router, rotate_header_router, render_ledger_router, export_secret_router, enrich_tenant_router, audit_batch_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
