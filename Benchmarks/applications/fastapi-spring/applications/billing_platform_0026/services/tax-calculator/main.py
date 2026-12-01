import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from tax_rate import router as tax_rate_router
from render_batch import router as render_batch_router
from compact_profile import router as compact_profile_router
from prune_invoice import router as prune_invoice_router
from export_checkpoint import router as export_checkpoint_router
from enrich_summary import router as enrich_summary_router
from publish_ledger import router as publish_ledger_router
from render_policy import router as render_policy_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(tax_rate_router)
app.include_router(render_batch_router)
app.include_router(compact_profile_router)
app.include_router(prune_invoice_router)
app.include_router(export_checkpoint_router)
app.include_router(enrich_summary_router)
app.include_router(publish_ledger_router)
app.include_router(render_policy_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
