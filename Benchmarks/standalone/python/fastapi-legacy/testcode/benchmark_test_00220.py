# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def tally_expenses(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    _request_value.set(tag_header)
    data = _request_value.get()
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
