import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rule_evaluate import router as rule_evaluate_router
from prune_schedule import router as prune_schedule_router
from normalize_checkpoint import router as normalize_checkpoint_router
from validate_bundle import router as validate_bundle_router
from normalize_ledger import router as normalize_ledger_router
from rotate_checkpoint import router as rotate_checkpoint_router
from prune_report import router as prune_report_router
from enrich_record import router as enrich_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(rule_evaluate_router)
api.include_router(prune_schedule_router)
api.include_router(normalize_checkpoint_router)
api.include_router(validate_bundle_router)
api.include_router(normalize_ledger_router)
api.include_router(rotate_checkpoint_router)
api.include_router(prune_report_router)
api.include_router(enrich_record_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
