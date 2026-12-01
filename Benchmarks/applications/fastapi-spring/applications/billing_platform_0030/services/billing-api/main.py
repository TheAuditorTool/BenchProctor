import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from invoice_intake import router as invoice_intake_router
from collect_record import router as collect_record_router
from resolve_schedule import router as resolve_schedule_router
from build_window import router as build_window_router
from fetch_dunning import router as fetch_dunning_router
from export_ledger import router as export_ledger_router
from summarize_digest import router as summarize_digest_router
from fetch_digest import router as fetch_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(invoice_intake_router)
app.include_router(collect_record_router)
app.include_router(resolve_schedule_router)
app.include_router(build_window_router)
app.include_router(fetch_dunning_router)
app.include_router(export_ledger_router)
app.include_router(summarize_digest_router)
app.include_router(fetch_digest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
