# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import jsonschema


router = APIRouter()


@router.post("/plan")
async def plan_budgets(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    item = str(user_id).split(',')
    data = ' '.join(item)
    record_slip = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(record_slip, media_type='application/octet-stream')
