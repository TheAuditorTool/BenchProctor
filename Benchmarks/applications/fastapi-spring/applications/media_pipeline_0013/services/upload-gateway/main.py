import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from asset_upload import router as asset_upload_router
from load_bundle import router as load_bundle_router
from format_summary import router as format_summary_router
from format_caption import router as format_caption_router
from export_digest import router as export_digest_router
from collect_window import router as collect_window_router
from prune_bundle import router as prune_bundle_router
from reconcile_header import router as reconcile_header_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(asset_upload_router)
app.include_router(load_bundle_router)
app.include_router(format_summary_router)
app.include_router(format_caption_router)
app.include_router(export_digest_router)
app.include_router(collect_window_router)
app.include_router(prune_bundle_router)
app.include_router(reconcile_header_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
