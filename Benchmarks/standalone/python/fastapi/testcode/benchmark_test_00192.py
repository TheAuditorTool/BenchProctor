# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import base64
import jsonschema


@dataclass
class GazetteSheet:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/prescriptions/cancel")
async def cancel_prescriptions(request: Request):
    sample = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    snapshot_lot = GazetteSheet(payload=sample)
    data = snapshot_lot.payload
    requested = request.query_params.get('channel', 'stable')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
