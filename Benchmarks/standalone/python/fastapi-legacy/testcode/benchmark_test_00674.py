# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


async def confirm_bookings(request: Request):
    requested = request.query_params.get('tab', 'summary')
    subject = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    heading_strip = []
    for fragment in str(subject).split(','):
        heading_strip.append(fragment.strip())
    data = ','.join(heading_strip)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp


router.add_api_route("/bookings/confirm", confirm_bookings, methods=["POST"])
