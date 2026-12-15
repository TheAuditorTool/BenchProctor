# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import json
from pydantic import BaseModel
import urllib.parse
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def publish_vendors(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = json.loads(json_value).get('value', '')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp


router.add_api_route("/vendors/publish", publish_vendors, methods=["POST"])
