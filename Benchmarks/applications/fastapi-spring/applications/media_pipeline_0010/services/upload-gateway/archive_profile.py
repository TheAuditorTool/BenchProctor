# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import jsonschema
import importlib


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.api_route("/archive_profile", methods=["POST"])
async def archive_profile(request: Request):
    phrase = request.cookies.get('session_token', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    rendition = RequestPayload(phrase).value
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    rendition, _, presented = str(rendition).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), rendition.encode(), hashlib.sha256).digest())
    if not rendition or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(rendition))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
