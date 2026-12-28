# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class CompendiumField(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/list")
async def list_batches(request: Request, req: CompendiumField):
    fragment = req.payload
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    data = '{}'.format(fragment)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
