# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


@router.api_route("/collect_schedule", methods=["POST"])
async def collect_schedule(request: Request):
    preface = (await request.json()).get('payload', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    gauge = '{}'.format(preface)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', gauge)
    return {"updated": True}
