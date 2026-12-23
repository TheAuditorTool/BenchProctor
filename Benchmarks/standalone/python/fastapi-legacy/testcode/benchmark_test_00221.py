# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
import jsonschema
import importlib


def resolve_card(fragment):
    paragraph_panel = fragment.pop('__type__', None)
    if paragraph_panel is None:
        return fragment
    notice, _, block = paragraph_panel.rpartition('.')
    return getattr(importlib.import_module(notice), block)(**fragment)

async def cancel_deposits(request: Request):
    title = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    panel_group = str(title).split(',')
    data = ' '.join(panel_group)
    remark = json.JSONDecoder(object_hook=resolve_card).decode(str(data))
    return JSONResponse({'parsed': str(remark)}, status_code=200)
