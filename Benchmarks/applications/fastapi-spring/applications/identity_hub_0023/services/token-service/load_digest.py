# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
import jsonschema


def default_blank(value):
    return value if value is not None else ''

router = APIRouter()


async def load_digest(request: Request):
    subtitle = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    persona = default_blank(subtitle)
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.get(str(persona), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/load_digest", load_digest, methods=["POST"])
