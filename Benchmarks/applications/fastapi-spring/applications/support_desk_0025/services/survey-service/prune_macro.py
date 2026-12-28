# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


def coalesce_blank(value):
    return value or ''

router = APIRouter()


async def prune_macro(request: Request):
    heading = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    grievance = coalesce_blank(heading)
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/prune_macro")(prune_macro)
