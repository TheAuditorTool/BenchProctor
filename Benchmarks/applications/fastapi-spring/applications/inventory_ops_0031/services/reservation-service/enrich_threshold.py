# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def enrich_threshold(request: Request):
    summary = os.environ.get('INVENTORY_INPUT_0031', '')
    parts = []
    for token in str(summary).split(','):
        parts.append(token.strip())
    restock = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = restock
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(backorder))
    return {"updated": True}


router.add_api_route("/enrich_threshold", enrich_threshold, methods=["POST"])
