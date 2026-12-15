# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse
import jsonschema


async def estimate_patients(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
