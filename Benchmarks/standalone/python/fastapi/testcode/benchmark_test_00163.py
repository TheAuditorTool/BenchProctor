# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from urllib.parse import unquote
import jsonschema


router = APIRouter()


@router.post("/rank")
async def rank_quotes(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    data = unquote(referer_value)
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}
