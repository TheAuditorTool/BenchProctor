import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from template_fill import router as template_fill_router
from build_schedule import router as build_schedule_router
from build_policy import router as build_policy_router
from format_index import router as format_index_router
from audit_schedule import router as audit_schedule_router
from collect_report import router as collect_report_router
from merge_window import router as merge_window_router
from validate_header import router as validate_header_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(template_fill_router)
app.include_router(build_schedule_router)
app.include_router(build_policy_router)
app.include_router(format_index_router)
app.include_router(audit_schedule_router)
app.include_router(collect_report_router)
app.include_router(merge_window_router)
app.include_router(validate_header_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
