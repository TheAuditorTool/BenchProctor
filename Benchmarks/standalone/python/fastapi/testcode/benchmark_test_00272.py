# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import yaml
import json
from fastapi.responses import JSONResponse
import jsonschema


async def hold_branches(request: Request):
    card = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    parts = str(card).split(',')
    data = ' '.join(parts)
    summary_extent = yaml.safe_load(data)
    return JSONResponse({'parsed': str(summary_extent)}, status_code=200)
