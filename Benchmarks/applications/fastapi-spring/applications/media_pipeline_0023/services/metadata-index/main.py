import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from metadata_index import router as metadata_index_router
from collect_receipt import router as collect_receipt_router
from prune_header import router as prune_header_router
from build_window import router as build_window_router
from prune_receipt import router as prune_receipt_router
from publish_profile import router as publish_profile_router
from publish_caption import router as publish_caption_router
from summarize_profile import router as summarize_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(metadata_index_router)
app.include_router(collect_receipt_router)
app.include_router(prune_header_router)
app.include_router(build_window_router)
app.include_router(prune_receipt_router)
app.include_router(publish_profile_router)
app.include_router(publish_caption_router)
app.include_router(summarize_profile_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
