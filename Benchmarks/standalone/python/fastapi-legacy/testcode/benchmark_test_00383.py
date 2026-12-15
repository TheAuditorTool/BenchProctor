# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/summarize")
async def summarize_contacts(request: Request):
    ua_value = request.headers.get('user-agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    data = RequestPayload(ua_value).value
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
