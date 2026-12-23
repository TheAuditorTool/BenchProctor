# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


@router.post("/terms/restore")
async def restore_terms(request: Request):
    title = (await request.body()).decode('utf-8')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = '%s' % str(title)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return {"updated": True}
