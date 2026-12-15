# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.post("/split")
async def split_deliveries(request: Request):
    ua_value = request.headers.get('user-agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(ua_value), re.DOTALL).group(1)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
