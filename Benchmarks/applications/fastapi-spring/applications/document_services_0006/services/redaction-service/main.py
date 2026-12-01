import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from redaction_apply import router as redaction_apply_router
from render_manifest import router as render_manifest_router
from archive_attachment import router as archive_attachment_router
from format_report import router as format_report_router
from enrich_policy import router as enrich_policy_router
from normalize_roster import router as normalize_roster_router
from reconcile_redaction import router as reconcile_redaction_router
from annotate_schedule import router as annotate_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(redaction_apply_router)
app.include_router(render_manifest_router)
app.include_router(archive_attachment_router)
app.include_router(format_report_router)
app.include_router(enrich_policy_router)
app.include_router(normalize_roster_router)
app.include_router(reconcile_redaction_router)
app.include_router(annotate_schedule_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
