import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from canary_promote import router as canary_promote_router
from compact_summary import router as compact_summary_router
from publish_checkpoint import router as publish_checkpoint_router
from render_approval import router as render_approval_router
from load_window import router as load_window_router
from normalize_record import router as normalize_record_router
from annotate_batch import router as annotate_batch_router
from publish_manifest import router as publish_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (canary_promote_router, compact_summary_router, publish_checkpoint_router, render_approval_router, load_window_router, normalize_record_router, annotate_batch_router, publish_manifest_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
