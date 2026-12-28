# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


async def format_profile(request: Request):
    wording = (await request.body()).decode('utf-8')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    os.popen('ls -l -- ' + str(wording)).read()
    return {"updated": True}


router.post("/format_profile")(format_profile)
