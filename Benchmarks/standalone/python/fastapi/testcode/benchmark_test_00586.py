# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/pledges/schedule")
async def schedule_pledges(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    chunk = []
    for card_lot in str(raw_body).split(','):
        chunk.append(card_lot.strip())
    data = ','.join(chunk)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
