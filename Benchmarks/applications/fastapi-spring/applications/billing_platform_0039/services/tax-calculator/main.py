import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from tax_rate import router as tax_rate_router
from format_batch import router as format_batch_router
from audit_manifest import router as audit_manifest_router
from verify_config import router as verify_config_router
from validate_config import router as validate_config_router
from audit_header import router as audit_header_router
from render_charge import router as render_charge_router
from compact_dunning import router as compact_dunning_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(tax_rate_router)
app.include_router(format_batch_router)
app.include_router(audit_manifest_router)
app.include_router(verify_config_router)
app.include_router(validate_config_router)
app.include_router(audit_header_router)
app.include_router(render_charge_router)
app.include_router(compact_dunning_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
