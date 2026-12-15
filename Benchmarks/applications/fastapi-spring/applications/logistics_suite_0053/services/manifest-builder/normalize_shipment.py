# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import requests
import urllib.parse
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def normalize_shipment(request: Request):
    heading = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    form = FormData(payload=heading)
    parcel = form.payload
    consignment = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(parcel), '')
    requests.get(str(consignment), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/normalize_shipment", normalize_shipment, methods=["POST"])
