# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


@router.post("/archive_policy")
async def archive_policy(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    backorder = '{}'.format(paragraph)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', backorder)
    return {"updated": True}
