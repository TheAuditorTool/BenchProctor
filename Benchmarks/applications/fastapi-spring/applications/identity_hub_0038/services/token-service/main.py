import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from token_mint import router as token_mint_router
from reconcile_config import router as reconcile_config_router
from format_session import router as format_session_router
from audit_threshold import router as audit_threshold_router
from build_report import router as build_report_router
from render_config import router as render_config_router
from validate_schedule import router as validate_schedule_router
from render_schedule import router as render_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(token_mint_router)
app.include_router(reconcile_config_router)
app.include_router(format_session_router)
app.include_router(audit_threshold_router)
app.include_router(build_report_router)
app.include_router(render_config_router)
app.include_router(validate_schedule_router)
app.include_router(render_schedule_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
