import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from publish_schedule import router as publish_schedule_router
from publish_config import router as publish_config_router
from publish_digest import router as publish_digest_router
from verify_report import router as verify_report_router
from export_article import router as export_article_router
from merge_header import router as merge_header_router
from publish_article import router as publish_article_router
from prune_batch import router as prune_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(publish_schedule_router)
api.include_router(publish_config_router)
api.include_router(publish_digest_router)
api.include_router(verify_report_router)
api.include_router(export_article_router)
api.include_router(merge_header_router)
api.include_router(publish_article_router)
api.include_router(prune_batch_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
