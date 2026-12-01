import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from settlement_batch import router as settlement_batch_router
from load_config import router as load_config_router
from publish_profile import router as publish_profile_router
from compact_threshold import router as compact_threshold_router
from enrich_checkpoint import router as enrich_checkpoint_router
from render_window import router as render_window_router
from resolve_receipt import router as resolve_receipt_router
from fetch_config import router as fetch_config_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(settlement_batch_router)
app.include_router(load_config_router)
app.include_router(publish_profile_router)
app.include_router(compact_threshold_router)
app.include_router(enrich_checkpoint_router)
app.include_router(render_window_router)
app.include_router(resolve_receipt_router)
app.include_router(fetch_config_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
