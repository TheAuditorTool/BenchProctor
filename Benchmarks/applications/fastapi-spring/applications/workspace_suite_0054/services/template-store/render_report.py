# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


async def render_report(request: Request):
    blurb = (await request.form()).get('field', '')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    wording = '%s' % (blurb,)
    subprocess.run(['echo', wording], shell=False)
    return {"updated": True}


router.add_api_route("/render_report", render_report, methods=["POST"])
