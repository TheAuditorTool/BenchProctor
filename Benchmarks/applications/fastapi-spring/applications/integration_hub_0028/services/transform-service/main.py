import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payload_transform import router as payload_transform_router
from rotate_threshold import router as rotate_threshold_router
from rotate_roster import router as rotate_roster_router
from load_threshold import router as load_threshold_router
from render_window import router as render_window_router
from build_partner import router as build_partner_router
from validate_threshold import router as validate_threshold_router
from render_snapshot import router as render_snapshot_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(payload_transform_router)
app.include_router(rotate_threshold_router)
app.include_router(rotate_roster_router)
app.include_router(load_threshold_router)
app.include_router(render_window_router)
app.include_router(build_partner_router)
app.include_router(validate_threshold_router)
app.include_router(render_snapshot_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
