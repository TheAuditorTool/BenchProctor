# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
import io
from pydantic import create_model
import importlib


def recast_line(caption):
    quote_lot = caption.pop('__type__', None)
    if quote_lot is None:
        return caption
    section, _, posting = quote_lot.rpartition('.')
    return getattr(importlib.import_module(section), posting)(**caption)

async def suspend_invoices(request: Request):
    phrase = request.headers.get('x-forwarded-host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    slot_item = io.StringIO()
    slot_item.write(str(phrase))
    data = slot_item.getvalue()
    panel = json.JSONDecoder(object_hook=recast_line).decode(str(data))
    return JSONResponse({'parsed': str(panel)}, status_code=200)
