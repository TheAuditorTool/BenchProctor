import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from dashboard_query import router as dashboard_query_router
from resolve_receipt import router as resolve_receipt_router
from normalize_metric import router as normalize_metric_router
from verify_alert import router as verify_alert_router
from build_digest import router as build_digest_router
from publish_summary import router as publish_summary_router
from format_trace import router as format_trace_router
from merge_receipt import router as merge_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(dashboard_query_router)
app.include_router(resolve_receipt_router)
app.include_router(normalize_metric_router)
app.include_router(verify_alert_router)
app.include_router(build_digest_router)
app.include_router(publish_summary_router)
app.include_router(format_trace_router)
app.include_router(merge_receipt_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
