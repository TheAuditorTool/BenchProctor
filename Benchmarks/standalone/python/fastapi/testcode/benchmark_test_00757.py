# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import yaml
from fastapi.responses import JSONResponse
import json
import jsonschema


async def transfer_assets(request: Request):
    chunk = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    combine_batch = lambda segment_piece: segment_piece.strip()
    data = combine_batch(chunk)
    note = yaml.safe_load(data)
    return JSONResponse({'parsed': str(note)}, status_code=200)
