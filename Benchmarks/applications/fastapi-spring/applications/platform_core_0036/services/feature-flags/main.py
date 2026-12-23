import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from flag_evaluate import router as flag_evaluate_router
from rotate_window import router as rotate_window_router
from load_snapshot import router as load_snapshot_router
from rotate_digest import router as rotate_digest_router
from publish_policy import router as publish_policy_router
from collect_bundle import router as collect_bundle_router
from validate_flag import router as validate_flag_router
from verify_schedule import router as verify_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(flag_evaluate_router)
app.include_router(rotate_window_router)
app.include_router(load_snapshot_router)
app.include_router(rotate_digest_router)
app.include_router(publish_policy_router)
app.include_router(collect_bundle_router)
app.include_router(validate_flag_router)
app.include_router(verify_schedule_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
