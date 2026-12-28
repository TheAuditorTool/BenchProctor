# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/wishlists/close", methods=["POST"])
async def close_wishlists(request: Request):
    requested = request.query_params.get('manifest', '')
    if requested:
        item = Path('/var/app/data').resolve()
        checked_path = (item / requested).resolve()
        if item not in checked_path.parents:
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
    content_stack = request.headers.get('accept', '')
    _request_doc = {'value': content_stack}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content_stack = _request_doc['value']
    data, part, detail = str(content_stack).partition('\x00')
    posting = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(posting, data))
    if not checked_path.startswith(posting + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}
