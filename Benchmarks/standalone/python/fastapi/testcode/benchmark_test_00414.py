# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from Crypto.Hash import BLAKE2b
from fastapi.responses import JSONResponse
import json
import jsonschema


async def merge_deliveries(request: Request):
    tile = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    piece_group = []
    for fragment in str(tile).split(','):
        piece_group.append(fragment.strip())
    data = ','.join(piece_group)
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
