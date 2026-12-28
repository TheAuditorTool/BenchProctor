# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/credits/price", methods=["POST"])
async def price_credits(request: Request):
    chunk = (await request.body()).decode('utf-8')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    if chunk:
        data = chunk
    else:
        data = ''
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}
