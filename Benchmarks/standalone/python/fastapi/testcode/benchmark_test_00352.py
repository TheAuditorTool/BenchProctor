# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64
import io
from app_runtime import db
import importlib


def rework_unit(part):
    fragment_tile = part.pop('__type__', None)
    if fragment_tile is None:
        return part
    tile, _, note = fragment_tile.rpartition('.')
    return getattr(importlib.import_module(tile), note)(**part)

router = APIRouter()


@router.post("/leases/archive")
async def archive_leases(request: Request):
    element = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_leases',)) or {'value': ''})['value']
    snapshot_unit = io.StringIO()
    snapshot_unit.write(str(element))
    data = snapshot_unit.getvalue()
    column = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not column:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    data, _, text = str(data).rpartition('.')
    card = base64.urlsafe_b64encode(hmac.new(column.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(text.encode(), card):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    snapshot_item = json.JSONDecoder(object_hook=rework_unit).decode(str(data))
    return JSONResponse({'parsed': str(snapshot_item)}, status_code=200)


@router.post("/leases/archive/draft")
async def store_archive_leases(request: Request):
    detail_column = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_leases', detail_column))
    return JSONResponse({'saved': True}, status_code=200)
