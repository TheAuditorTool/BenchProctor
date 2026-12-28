# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def activate_shipments(request: Request):
    panel = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    collect_group = lambda caption_extent: caption_extent.strip()
    data = collect_group(panel)
    documents = [posting for posting in yaml.safe_load_all(str(data))]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/shipments/activate", activate_shipments, methods=["POST"])
