# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/carts/track", methods=["POST"])
async def track_carts(request: Request):
    remark = (await request.body()).decode('utf-8')
    extent_batch = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_batch)
    remark = extent_batch['value']
    combine_batch = lambda piece: piece.strip()
    data = combine_batch(remark)
    chunk = list(string.ascii_letters + string.digits)
    random.shuffle(chunk)
    token = ''.join(chunk[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
