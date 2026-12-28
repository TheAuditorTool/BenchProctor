import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from preview_render import router as preview_render_router
from format_record import router as format_record_router
from reconcile_schedule import router as reconcile_schedule_router
from rotate_threshold import router as rotate_threshold_router
from resolve_article import router as resolve_article_router
from annotate_summary import router as annotate_summary_router
from export_summary import router as export_summary_router
from build_window import router as build_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(preview_render_router)
app.include_router(format_record_router)
app.include_router(reconcile_schedule_router)
app.include_router(rotate_threshold_router)
app.include_router(resolve_article_router)
app.include_router(annotate_summary_router)
app.include_router(export_summary_router)
app.include_router(build_window_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
