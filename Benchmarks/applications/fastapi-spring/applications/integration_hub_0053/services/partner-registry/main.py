import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from partner_register import router as partner_register_router
from enrich_receipt import router as enrich_receipt_router
from archive_snapshot import router as archive_snapshot_router
from annotate_summary import router as annotate_summary_router
from collect_window import router as collect_window_router
from audit_summary import router as audit_summary_router
from format_window import router as format_window_router
from render_profile import router as render_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(partner_register_router)
app.include_router(enrich_receipt_router)
app.include_router(archive_snapshot_router)
app.include_router(annotate_summary_router)
app.include_router(collect_window_router)
app.include_router(audit_summary_router)
app.include_router(format_window_router)
app.include_router(render_profile_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
