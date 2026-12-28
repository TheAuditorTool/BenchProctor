# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema


def resolve_card(entry):
    def combine_strip():
        return entry.strip()
    return combine_strip

router = APIRouter()


async def pin_contracts(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    paragraph_slip = resolve_card(upload_name)
    data = paragraph_slip()
    requested = int(str(data))
    block = requested + 1
    if not -2147483648 <= block <= 2147483647:
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    record = block
    return JSONResponse({'allocated': int(record)}, status_code=200)


router.add_api_route("/contracts/pin", pin_contracts, methods=["POST"])
