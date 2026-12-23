# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def summarize_payments(request: Request):
    part = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    data = str(part).replace('\x00', '')
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/payments/summarize", summarize_payments, methods=["POST"])
