# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema
from pathlib import Path


router = APIRouter()


async def render_policy(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    handshake = f'{note!s}'
    subtitle = os.path.join('/var/app/data', os.path.basename(handshake))
    Path(subtitle).write_text('data')
    return {"updated": True}


router.post("/render_policy")(render_policy)
