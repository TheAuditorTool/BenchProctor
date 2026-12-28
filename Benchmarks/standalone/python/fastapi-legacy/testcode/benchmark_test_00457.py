# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class PamphletPage(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/agreements/batch")
async def batch_agreements(request: Request, req: PamphletPage):
    remark = req.payload
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    pending = list(str(remark).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
