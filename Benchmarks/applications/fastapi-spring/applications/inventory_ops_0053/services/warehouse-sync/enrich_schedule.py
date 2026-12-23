# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


async def enrich_schedule(request: Request):
    preface = request.headers.get('referer', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    strip_value = lambda v: v.strip()
    backorder = strip_value(preface)
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return {"updated": True}


router.post("/enrich_schedule")(enrich_schedule)
