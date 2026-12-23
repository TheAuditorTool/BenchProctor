# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import jsonschema


def trim_value(value):
    return value.strip() if isinstance(value, str) else str(value)

router = APIRouter()


async def merge_schedule(request: Request):
    footnote = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    summary = trim_value(footnote)
    httpx.request('GET', str(summary), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/merge_schedule")(merge_schedule)
