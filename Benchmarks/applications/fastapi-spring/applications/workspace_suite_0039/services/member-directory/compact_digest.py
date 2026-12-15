# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def compact_digest(request: Request):
    headline = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    heading = str(headline).replace('\x00', '')
    requests.get(str(heading), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/compact_digest", compact_digest, methods=["POST"])
