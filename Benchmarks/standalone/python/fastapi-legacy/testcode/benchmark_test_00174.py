# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import jsonschema


router = APIRouter()


async def reconcile_programs(request: Request):
    caption = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    if caption:
        data = caption
    else:
        data = ''
    tile_stack = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not tile_stack:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, page = str(data).rpartition('.')
    section = base64.urlsafe_b64encode(hmac.new(tile_stack.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(page.encode(), section):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/programs/reconcile", reconcile_programs, methods=["POST"])
