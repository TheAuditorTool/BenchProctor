import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from invoice_intake import router as invoice_intake_router
from reconcile_checkpoint import router as reconcile_checkpoint_router
from validate_snapshot import router as validate_snapshot_router
from collect_manifest import router as collect_manifest_router
from fetch_schedule import router as fetch_schedule_router
from annotate_batch import router as annotate_batch_router
from validate_summary import router as validate_summary_router
from publish_threshold import router as publish_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (invoice_intake_router, reconcile_checkpoint_router, validate_snapshot_router, collect_manifest_router, fetch_schedule_router, annotate_batch_router, validate_summary_router, publish_threshold_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
