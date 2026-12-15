import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from artifact_publish import router as artifact_publish_router
from audit_header import router as audit_header_router
from format_policy import router as format_policy_router
from build_artifact import router as build_artifact_router
from enrich_schedule import router as enrich_schedule_router
from enrich_snapshot import router as enrich_snapshot_router
from compact_checkpoint import router as compact_checkpoint_router
from build_roster import router as build_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (artifact_publish_router, audit_header_router, format_policy_router, build_artifact_router, enrich_schedule_router, enrich_snapshot_router, compact_checkpoint_router, build_roster_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
