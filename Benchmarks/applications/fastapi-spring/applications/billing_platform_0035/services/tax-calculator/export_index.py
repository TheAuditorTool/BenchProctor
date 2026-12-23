# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def export_index(request: Request):
    subject = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    arrears = ','.join(map(str.strip, str(subject).split(',')))
    parsed = yaml.safe_load(arrears)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/export_index", export_index, methods=["POST"])
