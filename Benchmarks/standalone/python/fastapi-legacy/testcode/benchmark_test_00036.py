# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.post("/review")
async def review_estimates(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    parts = str(referer_value).split(',')
    data = ' '.join(parts)
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}
