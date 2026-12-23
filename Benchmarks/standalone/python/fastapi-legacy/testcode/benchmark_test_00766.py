# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
import jsonschema


class PortfolioEntry:
    def __init__(self, field):
        self._raw = field
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/submit")
async def submit_deposits(request: Request):
    requested = request.query_params.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    passage_leaf = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': passage_leaf}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage_leaf = _request_doc['value']
    data = PortfolioEntry(passage_leaf).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    exec(str(data))
    return {"updated": True, "archived": requested}
