# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import json
import jsonschema


class PortfolioPage(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/trainings/reserve")
async def reserve_trainings(request: Request, req: PortfolioPage):
    detail = req.payload
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    try:
        data = json.loads(detail).get('value', detail)
    except (json.JSONDecodeError, AttributeError):
        data = detail
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
