# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests
import json
import jsonschema


async def extend_donations(request: Request):
    requested = request.query_params.get('area', 'orders')
    draft = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = draft.get(str(requested), 'https://status.pycdn.io/health')
    panel_group = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': panel_group}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel_group = _request_doc['value']
    data = f'{panel_group!s}'
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True, "area": requested}
