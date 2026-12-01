import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from alert_route import router as alert_route_router
from render_alert import router as render_alert_router
from collect_threshold import router as collect_threshold_router
from audit_index import router as audit_index_router
from validate_header import router as validate_header_router
from load_profile import router as load_profile_router
from resolve_trace import router as resolve_trace_router
from build_checkpoint import router as build_checkpoint_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(alert_route_router)
app.include_router(render_alert_router)
app.include_router(collect_threshold_router)
app.include_router(audit_index_router)
app.include_router(validate_header_router)
app.include_router(load_profile_router)
app.include_router(resolve_trace_router)
app.include_router(build_checkpoint_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
