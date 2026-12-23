# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import jsonschema


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/addresses/extend", methods=["POST"])
async def extend_addresses(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = '{}'.format(user_id)
    requested = request.query_params.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    logging.info('User action: ' + str(data))
    return {"updated": True, "verbose": requested}
