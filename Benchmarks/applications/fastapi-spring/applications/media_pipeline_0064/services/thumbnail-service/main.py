import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from thumbnail_render import router as thumbnail_render_router
from compact_snapshot import router as compact_snapshot_router
from format_record import router as format_record_router
from load_window import router as load_window_router
from reconcile_report import router as reconcile_report_router
from export_window import router as export_window_router
from publish_stream import router as publish_stream_router
from publish_header import router as publish_header_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(thumbnail_render_router)
app.include_router(compact_snapshot_router)
app.include_router(format_record_router)
app.include_router(load_window_router)
app.include_router(reconcile_report_router)
app.include_router(export_window_router)
app.include_router(publish_stream_router)
app.include_router(publish_header_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
