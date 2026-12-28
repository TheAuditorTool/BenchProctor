# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def extend_tasks(request: Request):
    requested = request.query_params.get('manifest', '')
    if requested:
        slot = Path('/var/app/data').resolve()
        checked_path = (slot / requested).resolve()
        if slot not in checked_path.parents:
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
    clause_sheet = request.headers.get('accept', '')
    _request_doc = {'value': clause_sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause_sheet = _request_doc['value']
    data, detail, text = str(clause_sheet).partition('\x00')
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True}


router.add_api_route("/tasks/extend", extend_tasks, methods=["POST"])
