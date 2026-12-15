import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from partner_register import router as partner_register_router
from resolve_window import router as resolve_window_router
from enrich_snapshot import router as enrich_snapshot_router
from summarize_schedule import router as summarize_schedule_router
from summarize_manifest import router as summarize_manifest_router
from merge_digest import router as merge_digest_router
from format_webhook import router as format_webhook_router
from enrich_partner import router as enrich_partner_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (partner_register_router, resolve_window_router, enrich_snapshot_router, summarize_schedule_router, summarize_manifest_router, merge_digest_router, format_webhook_router, enrich_partner_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
