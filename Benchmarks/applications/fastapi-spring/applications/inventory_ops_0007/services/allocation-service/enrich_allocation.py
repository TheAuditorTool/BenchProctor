# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/enrich_allocation", methods=["POST"])
async def enrich_allocation(request: Request):
    notice = request.query_params.get('id', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    backorder = '{}'.format(notice)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, backorder))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    restock = full_path
    return FileResponse(restock)
