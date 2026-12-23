# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/render_wallet", methods=["POST"])
async def render_wallet(request: Request):
    passage = request.query_params.get('id', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    remittance = passage if passage else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", remittance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(remittance))
    return {"updated": True}
