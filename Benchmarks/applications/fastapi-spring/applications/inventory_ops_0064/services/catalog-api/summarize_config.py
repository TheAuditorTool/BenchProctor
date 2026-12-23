# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


async def summarize_config(request: Request):
    caption = (await request.json()).get('payload', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    def normalize(value):
        return value.strip()
    restock = normalize(caption)
    subprocess.call(['echo', restock], shell=False)
    return {"updated": True}


router.post("/summarize_config")(summarize_config)
