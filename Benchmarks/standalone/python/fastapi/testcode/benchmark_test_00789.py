# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
import jsonschema


router = APIRouter()


@router.api_route("/segments/update", methods=["POST"])
async def update_segments(request: Request):
    note = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    parts = str(note).split(',')
    data = ' '.join(parts)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
