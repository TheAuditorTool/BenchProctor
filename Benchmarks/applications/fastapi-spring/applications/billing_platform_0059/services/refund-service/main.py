import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from refund_issue import router as refund_issue_router
from annotate_batch import router as annotate_batch_router
from verify_profile import router as verify_profile_router
from prune_invoice import router as prune_invoice_router
from enrich_statement import router as enrich_statement_router
from prune_policy import router as prune_policy_router
from format_roster import router as format_roster_router
from reconcile_statement import router as reconcile_statement_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(refund_issue_router)
api.include_router(annotate_batch_router)
api.include_router(verify_profile_router)
api.include_router(prune_invoice_router)
api.include_router(enrich_statement_router)
api.include_router(prune_policy_router)
api.include_router(format_roster_router)
api.include_router(reconcile_statement_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
