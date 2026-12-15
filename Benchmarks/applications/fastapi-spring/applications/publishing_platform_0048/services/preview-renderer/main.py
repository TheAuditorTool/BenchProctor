import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from preview_render import router as preview_render_router
from format_policy import router as format_policy_router
from fetch_record import router as fetch_record_router
from build_snapshot import router as build_snapshot_router
from enrich_profile import router as enrich_profile_router
from collect_taxonomy import router as collect_taxonomy_router
from archive_header import router as archive_header_router
from resolve_ledger import router as resolve_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (preview_render_router, format_policy_router, fetch_record_router, build_snapshot_router, enrich_profile_router, collect_taxonomy_router, archive_header_router, resolve_ledger_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
