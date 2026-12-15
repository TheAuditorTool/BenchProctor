# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ssl
import urllib.parse
import jsonschema


router = APIRouter()


async def reserve_patients(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = ' '.join(str(tag_value).split())
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10).read()
    return {"updated": True}


router.add_api_route("/patients/reserve", reserve_patients, methods=["POST"])
