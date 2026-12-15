import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from trace_collect import router as trace_collect_router
from merge_manifest import router as merge_manifest_router
from format_record import router as format_record_router
from collect_alert import router as collect_alert_router
from publish_window import router as publish_window_router
from prune_digest import router as prune_digest_router
from publish_summary import router as publish_summary_router
from reconcile_checkpoint import router as reconcile_checkpoint_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(trace_collect_router)
app.include_router(merge_manifest_router)
app.include_router(format_record_router)
app.include_router(collect_alert_router)
app.include_router(publish_window_router)
app.include_router(prune_digest_router)
app.include_router(publish_summary_router)
app.include_router(reconcile_checkpoint_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
