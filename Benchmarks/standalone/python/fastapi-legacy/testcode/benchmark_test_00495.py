# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi import Form
import io
import jsonschema


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def cancel_patients(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(field_value))
    data = buffer.getvalue()
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/patients/cancel", cancel_patients, methods=["POST"])
