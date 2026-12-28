import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from syndication_push import router as syndication_push_router
from prune_summary import router as prune_summary_router
from compact_batch import router as compact_batch_router
from verify_roster import router as verify_roster_router
from format_profile import router as format_profile_router
from prune_article import router as prune_article_router
from archive_report import router as archive_report_router
from reconcile_policy import router as reconcile_policy_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (syndication_push_router, prune_summary_router, compact_batch_router, verify_roster_router, format_profile_router, prune_article_router, archive_report_router, reconcile_policy_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
