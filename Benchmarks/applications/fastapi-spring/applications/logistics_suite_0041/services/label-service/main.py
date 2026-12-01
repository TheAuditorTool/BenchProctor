import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from label_create import router as label_create_router
from build_threshold import router as build_threshold_router
from prune_roster import router as prune_roster_router
from collect_roster import router as collect_roster_router
from merge_digest import router as merge_digest_router
from export_window import router as export_window_router
from load_summary import router as load_summary_router
from format_report import router as format_report_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(label_create_router)
app.include_router(build_threshold_router)
app.include_router(prune_roster_router)
app.include_router(collect_roster_router)
app.include_router(merge_digest_router)
app.include_router(export_window_router)
app.include_router(load_summary_router)
app.include_router(format_report_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
