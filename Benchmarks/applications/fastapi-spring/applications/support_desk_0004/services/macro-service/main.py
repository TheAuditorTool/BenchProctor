import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from macro_apply import router as macro_apply_router
from summarize_checkpoint import router as summarize_checkpoint_router
from render_batch import router as render_batch_router
from compact_snapshot import router as compact_snapshot_router
from format_ledger import router as format_ledger_router
from compact_report import router as compact_report_router
from normalize_ticket import router as normalize_ticket_router
from normalize_record import router as normalize_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (macro_apply_router, summarize_checkpoint_router, render_batch_router, compact_snapshot_router, format_ledger_router, compact_report_router, normalize_ticket_router, normalize_record_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
