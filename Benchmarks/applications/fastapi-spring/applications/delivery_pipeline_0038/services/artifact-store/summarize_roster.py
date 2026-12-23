# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


async def summarize_roster(request: Request):
    heading = request.query_params.get('id', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    strip_value = lambda v: v.strip()
    transcript = strip_value(heading)
    subprocess.check_output('ls -l -- ' + str(transcript), shell=True)
    return {"updated": True}


router.post("/summarize_roster")(summarize_roster)
