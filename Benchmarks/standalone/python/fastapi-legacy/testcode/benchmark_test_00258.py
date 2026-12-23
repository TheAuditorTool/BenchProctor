# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import importlib


def lay_row(remark):
    text_piece = remark.pop('__type__', None)
    if text_piece is None:
        return remark
    entry, _, block = text_piece.rpartition('.')
    return getattr(importlib.import_module(entry), block)(**remark)

router = APIRouter()


@router.post("/jobs/resume")
async def resume_jobs(request: Request):
    notice = ((await request.form()).getlist('tags') or [''])[0]
    adapt_column = lambda fragment_slip: fragment_slip.strip()
    data = adapt_column(notice)
    fragment = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not fragment:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, title = str(data).rpartition('.')
    section = base64.urlsafe_b64encode(hmac.new(fragment.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(title.encode(), section):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    subject_extent = json.JSONDecoder(object_hook=lay_row).decode(str(data))
    return JSONResponse({'parsed': str(subject_extent)}, status_code=200)
