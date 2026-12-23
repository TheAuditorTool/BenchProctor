# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/load_shipment", methods=["POST"])
async def load_shipment(request: Request):
    footnote = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    pending = list(str(footnote).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    consignment = ','.join(collected)
    documents = [json.loads(line) for line in str(consignment).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
