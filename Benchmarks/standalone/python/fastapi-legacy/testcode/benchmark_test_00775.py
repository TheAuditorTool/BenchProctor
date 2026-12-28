# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def resume_patients(request: Request, id: str):
    panel = id
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = panel if panel else 'default'
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    requested = int(data)
    passage_panel = min(requested + 1, 2147483647)
    return JSONResponse({'allocated': passage_panel}, status_code=200)


router.add_api_route("/patients/resume/{id:path}", resume_patients, methods=["POST"])
