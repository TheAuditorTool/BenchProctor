import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from settlement_batch import router as settlement_batch_router
from summarize_digest import router as summarize_digest_router
from render_invoice import router as render_invoice_router
from collect_dunning import router as collect_dunning_router
from prune_charge import router as prune_charge_router
from publish_header import router as publish_header_router
from annotate_config import router as annotate_config_router
from build_header import router as build_header_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (settlement_batch_router, summarize_digest_router, render_invoice_router, collect_dunning_router, prune_charge_router, publish_header_router, annotate_config_router, build_header_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
