import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from fulfillment_queue import router as fulfillment_queue_router
from fetch_snapshot import router as fetch_snapshot_router
from export_fulfillment import router as export_fulfillment_router
from annotate_checkpoint import router as annotate_checkpoint_router
from merge_schedule import router as merge_schedule_router
from audit_policy import router as audit_policy_router
from render_report import router as render_report_router
from prune_threshold import router as prune_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (fulfillment_queue_router, fetch_snapshot_router, export_fulfillment_router, annotate_checkpoint_router, merge_schedule_router, audit_policy_router, render_report_router, prune_threshold_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
