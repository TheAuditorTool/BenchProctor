# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import jsonschema


router = APIRouter()


@router.api_route("/estimates/notify", methods=["POST"])
async def notify_estimates(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(user_id)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
