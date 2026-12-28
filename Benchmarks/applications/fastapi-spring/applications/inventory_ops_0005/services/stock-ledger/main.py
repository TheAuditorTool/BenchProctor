import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from stock_adjust import router as stock_adjust_router
from normalize_record import router as normalize_record_router
from collect_ledger import router as collect_ledger_router
from render_profile import router as render_profile_router
from prune_ledger import router as prune_ledger_router
from merge_threshold import router as merge_threshold_router
from summarize_allocation import router as summarize_allocation_router
from render_header import router as render_header_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(stock_adjust_router)
api.include_router(normalize_record_router)
api.include_router(collect_ledger_router)
api.include_router(render_profile_router)
api.include_router(prune_ledger_router)
api.include_router(merge_threshold_router)
api.include_router(summarize_allocation_router)
api.include_router(render_header_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
