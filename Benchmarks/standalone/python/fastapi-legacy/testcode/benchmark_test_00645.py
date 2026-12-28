# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import importlib


def restate_card(page):
    paragraph_row = page.pop('__type__', None)
    if paragraph_row is None:
        return page
    phrase, _, posting = paragraph_row.rpartition('.')
    return getattr(importlib.import_module(phrase), posting)(**page)

async def resume_reservations(request: Request):
    panel = ((await request.form()).getlist('tags') or [''])[0]
    try:
        data = json.loads(panel).get('value', panel)
    except (json.JSONDecodeError, AttributeError):
        data = panel
    sample_lot = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not sample_lot:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, section = str(data).rpartition('.')
    extent_stack = base64.urlsafe_b64encode(hmac.new(sample_lot.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(section.encode(), extent_stack):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    card_entry = json.JSONDecoder(object_hook=restate_card).decode(str(data))
    return JSONResponse({'parsed': str(card_entry)}, status_code=200)
