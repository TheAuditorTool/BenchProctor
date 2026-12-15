import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from capture_settle import router as capture_settle_router
from summarize_bundle import router as summarize_bundle_router
from rotate_threshold import router as rotate_threshold_router
from render_policy import router as render_policy_router
from compact_config import router as compact_config_router
from load_mandate import router as load_mandate_router
from load_dispute import router as load_dispute_router
from format_batch import router as format_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(capture_settle_router)
api.include_router(summarize_bundle_router)
api.include_router(rotate_threshold_router)
api.include_router(render_policy_router)
api.include_router(compact_config_router)
api.include_router(load_mandate_router)
api.include_router(load_dispute_router)
api.include_router(format_batch_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
