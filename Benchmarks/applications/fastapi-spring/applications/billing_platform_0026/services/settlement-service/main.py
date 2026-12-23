import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from settlement_batch import router as settlement_batch_router
from compact_charge import router as compact_charge_router
from enrich_dunning import router as enrich_dunning_router
from build_snapshot import router as build_snapshot_router
from build_bundle import router as build_bundle_router
from publish_charge import router as publish_charge_router
from summarize_policy import router as summarize_policy_router
from summarize_statement import router as summarize_statement_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(settlement_batch_router)
app.include_router(compact_charge_router)
app.include_router(enrich_dunning_router)
app.include_router(build_snapshot_router)
app.include_router(build_bundle_router)
app.include_router(publish_charge_router)
app.include_router(summarize_policy_router)
app.include_router(summarize_statement_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
