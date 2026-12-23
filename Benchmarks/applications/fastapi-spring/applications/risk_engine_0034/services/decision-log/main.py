import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from decision_record import router as decision_record_router
from rotate_schedule import router as rotate_schedule_router
from format_decision import router as format_decision_router
from format_digest import router as format_digest_router
from enrich_index import router as enrich_index_router
from publish_ledger import router as publish_ledger_router
from summarize_checkpoint import router as summarize_checkpoint_router
from load_screening import router as load_screening_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(decision_record_router)
app.include_router(rotate_schedule_router)
app.include_router(format_decision_router)
app.include_router(format_digest_router)
app.include_router(enrich_index_router)
app.include_router(publish_ledger_router)
app.include_router(summarize_checkpoint_router)
app.include_router(load_screening_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
