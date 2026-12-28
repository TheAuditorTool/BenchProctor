import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from trace_collect import router as trace_collect_router
from resolve_manifest import router as resolve_manifest_router
from validate_profile import router as validate_profile_router
from load_checkpoint import router as load_checkpoint_router
from build_bundle import router as build_bundle_router
from format_summary import router as format_summary_router
from audit_threshold import router as audit_threshold_router
from render_snapshot import router as render_snapshot_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (trace_collect_router, resolve_manifest_router, validate_profile_router, load_checkpoint_router, build_bundle_router, format_summary_router, audit_threshold_router, render_snapshot_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
