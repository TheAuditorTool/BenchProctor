# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import base64
import jsonschema


class PamphletPage:
    def __init__(self, title):
        self._raw = title
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/restore")
async def restore_discounts(request: Request):
    column_line = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': column_line}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column_line = _request_doc['value']
    data = PamphletPage(column_line).value
    documents = [json.loads(entry) for entry in str(data).splitlines() if entry.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
