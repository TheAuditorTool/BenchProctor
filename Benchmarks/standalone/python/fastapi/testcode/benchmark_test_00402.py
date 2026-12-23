# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def close_rosters(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    listing = {'value': '', 'mode': 'plain'} | {'value': referer_value}
    data = listing['value']
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return JSONResponse({'tool': name}, status_code=200)
    else:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    return {"updated": True}


router.add_api_route("/rosters/close", close_rosters, methods=["POST"])
