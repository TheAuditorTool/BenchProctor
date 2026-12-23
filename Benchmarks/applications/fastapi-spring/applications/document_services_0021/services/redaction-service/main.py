import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from redaction_apply import router as redaction_apply_router
from verify_manifest import router as verify_manifest_router
from prune_redaction import router as prune_redaction_router
from render_digest import router as render_digest_router
from validate_profile import router as validate_profile_router
from enrich_config import router as enrich_config_router
from prune_report import router as prune_report_router
from collect_receipt import router as collect_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (redaction_apply_router, verify_manifest_router, prune_redaction_router, render_digest_router, validate_profile_router, enrich_config_router, prune_report_router, collect_receipt_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
