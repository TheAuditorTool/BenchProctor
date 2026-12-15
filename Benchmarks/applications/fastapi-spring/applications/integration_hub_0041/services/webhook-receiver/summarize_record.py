# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def summarize_record(request: Request):
    synopsis = (await request.body()).decode('utf-8')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    handshake = RequestPayload(synopsis).value
    parsed = yaml.safe_load(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/summarize_record")(summarize_record)
