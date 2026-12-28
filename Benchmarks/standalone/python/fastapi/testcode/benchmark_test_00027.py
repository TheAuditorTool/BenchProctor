# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from pydantic import BaseModel
import urllib.parse
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def track_surveys(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data, chunk, item_row = str(json_value).partition('\x00')
    requested = request.query_params.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp


router.add_api_route("/surveys/track", track_surveys, methods=["POST"])
