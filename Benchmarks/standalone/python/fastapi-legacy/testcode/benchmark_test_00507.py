# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import jsonschema


async def hold_trips(request: Request):
    remark = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = '%s' % (remark,)
    panel_extent = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not panel_extent:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, fragment = str(data).rpartition('.')
    title = base64.urlsafe_b64encode(hmac.new(panel_extent.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(fragment.encode(), title):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
