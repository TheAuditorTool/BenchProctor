import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from macro_apply import router as macro_apply_router
from render_threshold import router as render_threshold_router
from summarize_roster import router as summarize_roster_router
from summarize_header import router as summarize_header_router
from build_window import router as build_window_router
from verify_config import router as verify_config_router
from resolve_snapshot import router as resolve_snapshot_router
from summarize_snapshot import router as summarize_snapshot_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(macro_apply_router)
app.include_router(render_threshold_router)
app.include_router(summarize_roster_router)
app.include_router(summarize_header_router)
app.include_router(build_window_router)
app.include_router(verify_config_router)
app.include_router(resolve_snapshot_router)
app.include_router(summarize_snapshot_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
