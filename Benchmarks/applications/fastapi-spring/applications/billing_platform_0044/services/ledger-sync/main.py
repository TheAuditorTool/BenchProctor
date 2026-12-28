import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from ledger_post import router as ledger_post_router
from normalize_report import router as normalize_report_router
from enrich_header import router as enrich_header_router
from enrich_summary import router as enrich_summary_router
from render_schedule import router as render_schedule_router
from normalize_snapshot import router as normalize_snapshot_router
from publish_snapshot import router as publish_snapshot_router
from summarize_record import router as summarize_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(ledger_post_router)
app.include_router(normalize_report_router)
app.include_router(enrich_header_router)
app.include_router(enrich_summary_router)
app.include_router(render_schedule_router)
app.include_router(normalize_snapshot_router)
app.include_router(publish_snapshot_router)
app.include_router(summarize_record_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
