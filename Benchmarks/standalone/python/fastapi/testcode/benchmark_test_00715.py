# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import json
import hashlib
from app_runtime import db


class BundleUnit(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/carriers/tally", methods=["POST"])
async def tally_carriers(request: Request, req: BundleUnit):
    sample = req.payload
    try:
        data = json.loads(sample).get('value', sample)
    except (json.JSONDecodeError, AttributeError):
        data = sample
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
