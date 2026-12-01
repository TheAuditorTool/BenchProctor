import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from mandate_register import router as mandate_register_router
from summarize_report import router as summarize_report_router
from build_profile import router as build_profile_router
from archive_bundle import router as archive_bundle_router
from annotate_index import router as annotate_index_router
from archive_report import router as archive_report_router
from enrich_window import router as enrich_window_router
from annotate_profile import router as annotate_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(mandate_register_router)
app.include_router(summarize_report_router)
app.include_router(build_profile_router)
app.include_router(archive_bundle_router)
app.include_router(annotate_index_router)
app.include_router(archive_report_router)
app.include_router(enrich_window_router)
app.include_router(annotate_profile_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
