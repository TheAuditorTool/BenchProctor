# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
import jsonschema


router = APIRouter()


@router.api_route("/teams/reassign", methods=["POST"])
async def reassign_teams(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    item = str(user_id).split(',')
    data = ' '.join(item)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    sample_block = io.FileIO(checked_path)
    return StreamingResponse(sample_block, media_type='application/octet-stream')
