# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
import jsonschema


router = APIRouter()


async def suspend_loans(request: Request):
    strip = request.headers.get('referer', '')
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    def extend_row(sample_record):
        yield sample_record
    data = next(extend_row(strip))
    requested = request.query_params.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp


router.add_api_route("/loans/suspend", suspend_loans, methods=["POST"])
