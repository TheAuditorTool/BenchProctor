# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


@router.api_route("/summarize_bundle", methods=["POST"])
async def summarize_bundle(request: Request):
    subtitle = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    def normalize(value):
        return value.strip()
    persona = normalize(subtitle)
    os.unlink('/var/app/data/' + str(persona))
    return {"updated": True}
