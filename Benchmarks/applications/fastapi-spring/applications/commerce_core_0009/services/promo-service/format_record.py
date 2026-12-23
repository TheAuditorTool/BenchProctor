# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import re
import base64
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.post("/format_record")
async def format_record(request: Request):
    paragraph = request.headers.get('accept', '')
    backorder = re.fullmatch(r'(.*)', str(paragraph), re.DOTALL).group(1)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    backorder, _, presented = str(backorder).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), backorder.encode(), hashlib.sha256).digest())
    if not backorder or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(backorder))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
