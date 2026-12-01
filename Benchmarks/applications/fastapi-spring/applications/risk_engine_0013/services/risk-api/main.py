import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from risk_score import router as risk_score_router
from annotate_threshold import router as annotate_threshold_router
from load_checkpoint import router as load_checkpoint_router
from export_summary import router as export_summary_router
from reconcile_schedule import router as reconcile_schedule_router
from verify_digest import router as verify_digest_router
from prune_index import router as prune_index_router
from export_snapshot import router as export_snapshot_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(risk_score_router)
app.include_router(annotate_threshold_router)
app.include_router(load_checkpoint_router)
app.include_router(export_summary_router)
app.include_router(reconcile_schedule_router)
app.include_router(verify_digest_router)
app.include_router(prune_index_router)
app.include_router(export_snapshot_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
