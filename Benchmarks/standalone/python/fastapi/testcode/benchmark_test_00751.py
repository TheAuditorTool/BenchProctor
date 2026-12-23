# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import json
import jsonschema


class DocketExtent(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/summarize")
async def summarize_terms(request: Request, req: DocketExtent):
    sentence = req.payload
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    try:
        data = json.loads(sentence).get('value', sentence)
    except (json.JSONDecodeError, AttributeError):
        data = sentence
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
