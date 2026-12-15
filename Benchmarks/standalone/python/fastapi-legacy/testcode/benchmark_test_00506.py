# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import BLAKE2b
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/update/{id:path}")
async def update_quotes(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = str(path_value).replace('\x00', '')
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
