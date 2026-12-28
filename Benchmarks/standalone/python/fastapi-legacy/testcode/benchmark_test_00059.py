# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
import importlib


def recast_line(section):
    item_extent = section.pop('__type__', None)
    if item_extent is None:
        return section
    caption, _, posting = item_extent.rpartition('.')
    return getattr(importlib.import_module(caption), posting)(**section)

async def transfer_contacts(request: Request):
    panel = ((await request.form()).getlist('tags') or [''])[0]
    try:
        data = json.loads(panel).get('value', panel)
    except (json.JSONDecodeError, AttributeError):
        data = panel
    phrase_entry = json.JSONDecoder(object_hook=recast_line).decode(str(data))
    return JSONResponse({'parsed': str(phrase_entry)}, status_code=200)
