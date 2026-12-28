# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class TabletPart(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/estimates/lock")
async def lock_estimates(request: Request, req: TabletPart):
    note = req.payload
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    if note:
        data = note
    else:
        data = ''
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
