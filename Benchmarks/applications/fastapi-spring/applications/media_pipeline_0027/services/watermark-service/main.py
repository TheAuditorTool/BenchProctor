import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from watermark_apply import router as watermark_apply_router
from prune_window import router as prune_window_router
from summarize_manifest import router as summarize_manifest_router
from merge_caption import router as merge_caption_router
from summarize_profile import router as summarize_profile_router
from export_receipt import router as export_receipt_router
from merge_window import router as merge_window_router
from annotate_summary import router as annotate_summary_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(watermark_apply_router)
app.include_router(prune_window_router)
app.include_router(summarize_manifest_router)
app.include_router(merge_caption_router)
app.include_router(summarize_profile_router)
app.include_router(export_receipt_router)
app.include_router(merge_window_router)
app.include_router(annotate_summary_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
