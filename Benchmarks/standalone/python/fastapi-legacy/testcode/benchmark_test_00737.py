# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/clinics/split", methods=["POST"])
async def split_clinics(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data, _sep, _rest = str(xml_value).partition('\x00')
    chars = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
