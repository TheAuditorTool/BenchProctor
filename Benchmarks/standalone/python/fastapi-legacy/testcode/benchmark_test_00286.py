# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


async def track_vouchers(request: Request):
    subject = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    encoded_session = urllib.parse.quote(str(subject), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


router.add_api_route("/vouchers/track", track_vouchers, methods=["POST"])
