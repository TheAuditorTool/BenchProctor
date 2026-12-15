import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from shipment_quote import router as shipment_quote_router
from publish_index import router as publish_index_router
from verify_shipment import router as verify_shipment_router
from verify_header import router as verify_header_router
from summarize_window import router as summarize_window_router
from format_shipment import router as format_shipment_router
from load_index import router as load_index_router
from export_window import router as export_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(shipment_quote_router)
api.include_router(publish_index_router)
api.include_router(verify_shipment_router)
api.include_router(verify_header_router)
api.include_router(summarize_window_router)
api.include_router(format_shipment_router)
api.include_router(load_index_router)
api.include_router(export_window_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
