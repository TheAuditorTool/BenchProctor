# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/archive")
async def archive_terms(request: Request):
    portion = request.cookies.get('session_token', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    panel_page = {'value': '', 'mode': 'plain'} | {'value': portion}
    data = panel_page['value']
    documents = [sheet for sheet in yaml.safe_load_all(str(data))]
    return JSONResponse({'documents': len(documents)}, status_code=200)
