# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def reopen_pledges(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    listing = {'value': '', 'mode': 'plain'} | {'value': user_id}
    data = listing['value']
    content_strip = {'config.json', 'index.html', 'readme.md'}
    if data not in content_strip:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}


router.add_api_route("/pledges/reopen", reopen_pledges, methods=["POST"])
