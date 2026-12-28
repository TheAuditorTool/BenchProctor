# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
import jsonschema


async def rate_payouts(request: Request):
    requested = request.query_params.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    field = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    collect_block = lambda cell_piece: cell_piece.strip()
    data = collect_block(field)
    exec(str(data))
    return {"updated": True, "dry_run": requested}
