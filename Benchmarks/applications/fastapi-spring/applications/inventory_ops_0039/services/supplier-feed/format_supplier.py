# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from app_runtime import redis_client


router = APIRouter()


async def format_supplier(request: Request):
    snippet = redis_client.get('user_data')
    backorder = [item for item in [snippet, None] if item is not None][0]
    documents = [doc for doc in yaml.load_all(str(backorder), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/format_supplier")(format_supplier)
