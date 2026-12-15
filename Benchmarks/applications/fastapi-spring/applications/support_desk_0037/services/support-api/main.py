import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from ticket_create import router as ticket_create_router
from export_macro import router as export_macro_router
from export_config import router as export_config_router
from merge_report import router as merge_report_router
from format_profile import router as format_profile_router
from validate_digest import router as validate_digest_router
from summarize_config import router as summarize_config_router
from reconcile_manifest import router as reconcile_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (ticket_create_router, export_macro_router, export_config_router, merge_report_router, format_profile_router, validate_digest_router, summarize_config_router, reconcile_manifest_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
