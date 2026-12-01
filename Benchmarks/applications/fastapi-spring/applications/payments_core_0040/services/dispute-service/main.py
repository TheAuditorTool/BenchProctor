import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from dispute_open import router as dispute_open_router
from rotate_config import router as rotate_config_router
from merge_report import router as merge_report_router
from render_summary import router as render_summary_router
from audit_config import router as audit_config_router
from publish_dispute import router as publish_dispute_router
from resolve_window import router as resolve_window_router
from publish_threshold import router as publish_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(dispute_open_router)
app.include_router(rotate_config_router)
app.include_router(merge_report_router)
app.include_router(render_summary_router)
app.include_router(audit_config_router)
app.include_router(publish_dispute_router)
app.include_router(resolve_window_router)
app.include_router(publish_threshold_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
