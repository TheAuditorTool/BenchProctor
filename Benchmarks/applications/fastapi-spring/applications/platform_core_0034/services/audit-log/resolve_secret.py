# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
from pydantic import create_model
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.api_route("/resolve_secret", methods=["POST"])
async def resolve_secret(request: Request):
    subtitle = request.headers.get('user-agent', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    handshake = f'{subtitle!s}'
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    verified_payload, _, presented = str(handshake).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    handshake = verified_payload
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(handshake))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
