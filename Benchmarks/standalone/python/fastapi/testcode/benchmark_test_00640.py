# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.post("/coupons/approve")
async def approve_coupons(request: Request):
    piece = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    chunk_group = []
    for content in str(piece).split(','):
        chunk_group.append(content.strip())
    data = ','.join(chunk_group)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
