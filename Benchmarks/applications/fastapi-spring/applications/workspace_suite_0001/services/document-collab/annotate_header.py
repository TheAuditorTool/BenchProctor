# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


def coalesce_blank(value):
    return value or ''

router = APIRouter()


async def annotate_header(request: Request):
    passage = request.headers.get('referer', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    heading = coalesce_blank(passage)
    requests.get(str(heading), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/annotate_header", annotate_header, methods=["POST"])
