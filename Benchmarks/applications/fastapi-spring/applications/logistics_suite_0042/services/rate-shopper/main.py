import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rate_shop import router as rate_shop_router
from prune_digest import router as prune_digest_router
from collect_ledger import router as collect_ledger_router
from audit_waybill import router as audit_waybill_router
from export_manifest import router as export_manifest_router
from export_record import router as export_record_router
from prune_profile import router as prune_profile_router
from archive_index import router as archive_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(rate_shop_router)
app.include_router(prune_digest_router)
app.include_router(collect_ledger_router)
app.include_router(audit_waybill_router)
app.include_router(export_manifest_router)
app.include_router(export_record_router)
app.include_router(prune_profile_router)
app.include_router(archive_index_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
