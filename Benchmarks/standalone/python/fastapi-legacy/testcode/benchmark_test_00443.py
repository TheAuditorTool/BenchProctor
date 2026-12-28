# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi import Form
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import importlib


def unfold_slip(listing):
    passage_column = listing.pop('__type__', None)
    if passage_column is None:
        return listing
    section, _, page = passage_column.rpartition('.')
    return getattr(importlib.import_module(section), page)(**listing)

router = APIRouter()


@router.post("/drivers/reconcile")
async def reconcile_drivers(request: Request, field: str = Form('')):
    panel = field
    def present_slip(paragraph_sheet):
        yield paragraph_sheet
    data = next(present_slip(panel))
    posting = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not posting:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, caption = str(data).rpartition('.')
    phrase = base64.urlsafe_b64encode(hmac.new(posting.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(caption.encode(), phrase):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    portion_column = json.JSONDecoder(object_hook=unfold_slip).decode(str(data))
    return JSONResponse({'parsed': str(portion_column)}, status_code=200)
