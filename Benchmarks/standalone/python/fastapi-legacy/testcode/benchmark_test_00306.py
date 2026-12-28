# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def lock_pledges(request: Request):
    section = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    arrange_line = lambda sheet_panel: sheet_panel.strip()
    data = arrange_line(section)
    documents = [phrase for phrase in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/pledges/lock", lock_pledges, methods=["POST"])
