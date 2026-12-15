import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from sample_config import router as sample_config_router
from audit_metric import router as audit_metric_router
from fetch_digest import router as fetch_digest_router
from summarize_manifest import router as summarize_manifest_router
from annotate_receipt import router as annotate_receipt_router
from rotate_digest import router as rotate_digest_router
from annotate_alert import router as annotate_alert_router
from audit_trace import router as audit_trace_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(sample_config_router)
app.include_router(audit_metric_router)
app.include_router(fetch_digest_router)
app.include_router(summarize_manifest_router)
app.include_router(annotate_receipt_router)
app.include_router(rotate_digest_router)
app.include_router(annotate_alert_router)
app.include_router(audit_trace_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
