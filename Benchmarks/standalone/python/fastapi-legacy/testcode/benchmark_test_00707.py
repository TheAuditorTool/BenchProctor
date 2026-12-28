# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


@router.api_route("/deposits/prioritize", methods=["POST"])
async def prioritize_deposits(request: Request):
    requested = request.query_params.get('tab', 'summary')
    notice = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    topic_card = []
    for excerpt in str(notice).split(','):
        topic_card.append(excerpt.strip())
    data = ','.join(topic_card)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
