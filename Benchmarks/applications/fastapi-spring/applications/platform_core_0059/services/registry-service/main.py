import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from service_register import router as service_register_router
from normalize_secret import router as normalize_secret_router
from fetch_tenant import router as fetch_tenant_router
from normalize_checkpoint import router as normalize_checkpoint_router
from reconcile_bundle import router as reconcile_bundle_router
from export_manifest import router as export_manifest_router
from format_bundle import router as format_bundle_router
from summarize_batch import router as summarize_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(service_register_router)
app.include_router(normalize_secret_router)
app.include_router(fetch_tenant_router)
app.include_router(normalize_checkpoint_router)
app.include_router(reconcile_bundle_router)
app.include_router(export_manifest_router)
app.include_router(format_bundle_router)
app.include_router(summarize_batch_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
