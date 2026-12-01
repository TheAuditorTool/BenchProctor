import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from tax_rate import router as tax_rate_router
from format_batch import router as format_batch_router
from audit_summary import router as audit_summary_router
from build_ledger import router as build_ledger_router
from load_statement import router as load_statement_router
from prune_charge import router as prune_charge_router
from prune_dunning import router as prune_dunning_router
from load_digest import router as load_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(tax_rate_router)
app.include_router(format_batch_router)
app.include_router(audit_summary_router)
app.include_router(build_ledger_router)
app.include_router(load_statement_router)
app.include_router(prune_charge_router)
app.include_router(prune_dunning_router)
app.include_router(load_digest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
