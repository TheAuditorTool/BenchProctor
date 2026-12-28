# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class AlbumPart(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/claims/transfer", methods=["POST"])
async def transfer_claims(request: Request, req: AlbumPart):
    quote = req.payload
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    if quote:
        data = quote
    else:
        data = ''
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
