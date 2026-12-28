# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import jsonschema


router = APIRouter()


async def verify_receipt(request: Request):
    phrase = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    entries = {'value': phrase}
    byline = entries.get('value', '')
    yaml.load(byline, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/verify_receipt", verify_receipt, methods=["POST"])
