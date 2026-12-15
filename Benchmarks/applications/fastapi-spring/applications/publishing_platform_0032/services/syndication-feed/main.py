import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from syndication_push import router as syndication_push_router
from archive_policy import router as archive_policy_router
from format_config import router as format_config_router
from render_profile import router as render_profile_router
from rotate_record import router as rotate_record_router
from archive_profile import router as archive_profile_router
from build_batch import router as build_batch_router
from prune_receipt import router as prune_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(syndication_push_router)
api.include_router(archive_policy_router)
api.include_router(format_config_router)
api.include_router(render_profile_router)
api.include_router(rotate_record_router)
api.include_router(archive_profile_router)
api.include_router(build_batch_router)
api.include_router(prune_receipt_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
