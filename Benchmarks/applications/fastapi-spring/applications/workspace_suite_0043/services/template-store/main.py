import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from template_apply import router as template_apply_router
from archive_batch import router as archive_batch_router
from enrich_ledger import router as enrich_ledger_router
from collect_ledger import router as collect_ledger_router
from fetch_batch import router as fetch_batch_router
from collect_index import router as collect_index_router
from load_roster import router as load_roster_router
from compact_roster import router as compact_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (template_apply_router, archive_batch_router, enrich_ledger_router, collect_ledger_router, fetch_batch_router, collect_index_router, load_roster_router, compact_roster_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
