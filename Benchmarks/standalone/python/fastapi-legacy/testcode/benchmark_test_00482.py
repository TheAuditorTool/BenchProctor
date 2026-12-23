# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/itineraries/publish", methods=["POST"])
async def publish_itineraries(request: Request):
    title = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    fragment_extent = str(title).split(',')
    data = ' '.join(fragment_extent)
    remark = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(remark)}, status_code=200)
