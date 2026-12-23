import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from alert_triage import router as alert_triage_router
from prune_checkpoint import router as prune_checkpoint_router
from build_index import router as build_index_router
from collect_window import router as collect_window_router
from validate_config import router as validate_config_router
from collect_record import router as collect_record_router
from rotate_digest import router as rotate_digest_router
from resolve_record import router as resolve_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(alert_triage_router)
app.include_router(prune_checkpoint_router)
app.include_router(build_index_router)
app.include_router(collect_window_router)
app.include_router(validate_config_router)
app.include_router(collect_record_router)
app.include_router(rotate_digest_router)
app.include_router(resolve_record_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
