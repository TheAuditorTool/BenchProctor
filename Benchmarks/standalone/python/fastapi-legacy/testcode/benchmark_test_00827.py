# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read
logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/vouchers/reconcile", methods=["POST"])
async def reconcile_vouchers(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    reader = make_reader(user_id)
    data = reader()
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True, "page": page}
