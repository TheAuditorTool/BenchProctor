import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from alert_triage import router as alert_triage_router
from build_profile import router as build_profile_router
from publish_roster import router as publish_roster_router
from render_threshold import router as render_threshold_router
from prune_schedule import router as prune_schedule_router
from prune_decision import router as prune_decision_router
from audit_snapshot import router as audit_snapshot_router
from fetch_schedule import router as fetch_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(alert_triage_router)
api.include_router(build_profile_router)
api.include_router(publish_roster_router)
api.include_router(render_threshold_router)
api.include_router(prune_schedule_router)
api.include_router(prune_decision_router)
api.include_router(audit_snapshot_router)
api.include_router(fetch_schedule_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
