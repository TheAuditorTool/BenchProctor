import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from thumbnail_render import router as thumbnail_render_router
from enrich_stream import router as enrich_stream_router
from load_window import router as load_window_router
from enrich_caption import router as enrich_caption_router
from rotate_ledger import router as rotate_ledger_router
from audit_report import router as audit_report_router
from format_batch import router as format_batch_router
from annotate_config import router as annotate_config_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (thumbnail_render_router, enrich_stream_router, load_window_router, enrich_caption_router, rotate_ledger_router, audit_report_router, format_batch_router, annotate_config_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
