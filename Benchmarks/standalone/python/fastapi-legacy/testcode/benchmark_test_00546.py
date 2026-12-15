# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import jsonschema


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def restore_claims(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(xml_value)
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/claims/restore", restore_claims, methods=["POST"])
