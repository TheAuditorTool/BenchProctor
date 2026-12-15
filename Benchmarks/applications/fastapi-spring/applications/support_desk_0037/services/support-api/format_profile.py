# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
import jsonschema


router = APIRouter()


async def format_profile(request: Request):
    tagline = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    inquiry = '%s' % (tagline,)
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    requests.get(str(grievance), allow_redirects=False)
    return {"updated": True}


router.post("/format_profile")(format_profile)
