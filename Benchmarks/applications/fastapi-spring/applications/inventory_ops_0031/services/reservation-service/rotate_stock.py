# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def rotate_stock(request: Request):
    summary = request.headers.get('x-forwarded-for', '')
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    restock = ','.join(parts)
    documents = [doc for doc in yaml.safe_load_all(str(restock))]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/rotate_stock", rotate_stock, methods=["POST"])
