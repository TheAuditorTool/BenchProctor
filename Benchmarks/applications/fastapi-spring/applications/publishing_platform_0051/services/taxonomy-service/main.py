import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from taxonomy_tag import router as taxonomy_tag_router
from enrich_ledger import router as enrich_ledger_router
from format_summary import router as format_summary_router
from export_config import router as export_config_router
from export_snapshot import router as export_snapshot_router
from build_receipt import router as build_receipt_router
from publish_roster import router as publish_roster_router
from summarize_index import router as summarize_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(taxonomy_tag_router)
app.include_router(enrich_ledger_router)
app.include_router(format_summary_router)
app.include_router(export_config_router)
app.include_router(export_snapshot_router)
app.include_router(build_receipt_router)
app.include_router(publish_roster_router)
app.include_router(summarize_index_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
