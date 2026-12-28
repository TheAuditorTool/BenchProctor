# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi.responses import JSONResponse
import json
import jsonschema


async def batch_bids(request: Request):
    snapshot = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    digest = hashlib.sha1(str(snapshot).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
