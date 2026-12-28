# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class LedgerPart(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/positions/reschedule")
async def reschedule_positions(request: Request, req: LedgerPart):
    snapshot = req.payload
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    data = '{}'.format(snapshot)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
