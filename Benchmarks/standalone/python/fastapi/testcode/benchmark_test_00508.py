# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from pathlib import Path


router = APIRouter()


@router.api_route("/plans/list", methods=["POST"])
async def list_plans(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data, _sep, _rest = str(user_id).partition('\x00')
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True}
