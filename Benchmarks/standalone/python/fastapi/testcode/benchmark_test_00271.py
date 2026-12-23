# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import importlib


def deliver_entry(note):
    topic_stack = note.pop('__type__', None)
    if topic_stack is None:
        return note
    portion, _, card = topic_stack.rpartition('.')
    return getattr(importlib.import_module(portion), card)(**note)

router = APIRouter()


async def merge_pledges(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    sheet = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not sheet:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, segment_part = str(data).rpartition('.')
    chunk = base64.urlsafe_b64encode(hmac.new(sheet.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(segment_part.encode(), chunk):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    outline = json.JSONDecoder(object_hook=deliver_entry).decode(str(data))
    return JSONResponse({'parsed': str(outline)}, status_code=200)


router.add_api_route("/pledges/merge", merge_pledges, methods=["POST"])
