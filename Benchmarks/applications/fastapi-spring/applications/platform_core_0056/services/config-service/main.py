import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from config_rollout import router as config_rollout_router
from load_window import router as load_window_router
from reconcile_manifest import router as reconcile_manifest_router
from fetch_batch import router as fetch_batch_router
from format_report import router as format_report_router
from summarize_threshold import router as summarize_threshold_router
from render_schedule import router as render_schedule_router
from merge_manifest import router as merge_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(config_rollout_router)
app.include_router(load_window_router)
app.include_router(reconcile_manifest_router)
app.include_router(fetch_batch_router)
app.include_router(format_report_router)
app.include_router(summarize_threshold_router)
app.include_router(render_schedule_router)
app.include_router(merge_manifest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
