# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/teams/schedule")
async def schedule_teams(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    fragment = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = fragment['value']
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return {"updated": True}
