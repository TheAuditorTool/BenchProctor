import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from queue_bridge import router as queue_bridge_router
from export_partner import router as export_partner_router
from export_receipt import router as export_receipt_router
from resolve_threshold import router as resolve_threshold_router
from collect_ledger import router as collect_ledger_router
from fetch_partner import router as fetch_partner_router
from format_checkpoint import router as format_checkpoint_router
from enrich_manifest import router as enrich_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(queue_bridge_router)
app.include_router(export_partner_router)
app.include_router(export_receipt_router)
app.include_router(resolve_threshold_router)
app.include_router(collect_ledger_router)
app.include_router(fetch_partner_router)
app.include_router(format_checkpoint_router)
app.include_router(enrich_manifest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
