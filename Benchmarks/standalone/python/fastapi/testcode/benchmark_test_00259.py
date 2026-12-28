# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import timeit
from fastapi.responses import JSONResponse
import json
import jsonschema


async def list_menus(request: Request):
    text = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    def collect_column(excerpt_batch):
        return excerpt_batch.strip()
    data = collect_column(text)
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True, "threshold": requested}
