# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
import importlib


def adapt_record(note):
    field_group = note.pop('__type__', None)
    if field_group is None:
        return note
    outline, _, clause = field_group.rpartition('.')
    return getattr(importlib.import_module(outline), clause)(**note)

async def submit_menus(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = ' '.join(str(raw_body).split())
    chunk = json.JSONDecoder(object_hook=adapt_record).decode(str(data))
    return JSONResponse({'parsed': str(chunk)}, status_code=200)
