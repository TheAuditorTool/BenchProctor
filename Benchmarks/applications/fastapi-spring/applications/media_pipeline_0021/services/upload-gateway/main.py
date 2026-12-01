import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from asset_upload import router as asset_upload_router
from compact_schedule import router as compact_schedule_router
from collect_ledger import router as collect_ledger_router
from load_snapshot import router as load_snapshot_router
from compact_record import router as compact_record_router
from collect_header import router as collect_header_router
from merge_receipt import router as merge_receipt_router
from verify_receipt import router as verify_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(asset_upload_router)
app.include_router(compact_schedule_router)
app.include_router(collect_ledger_router)
app.include_router(load_snapshot_router)
app.include_router(compact_record_router)
app.include_router(collect_header_router)
app.include_router(merge_receipt_router)
app.include_router(verify_receipt_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
