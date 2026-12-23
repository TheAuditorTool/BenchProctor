# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/settle")
async def settle_guests(request: Request):
    remark = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = str(remark).replace('\x00', '')
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
