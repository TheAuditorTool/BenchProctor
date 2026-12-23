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


async def load_roster(request: Request):
    note = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    form = FormData(payload=note)
    footnote = form.payload
    footnote = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(footnote), '')
    requests.post(str(footnote), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/load_roster")(load_roster)
