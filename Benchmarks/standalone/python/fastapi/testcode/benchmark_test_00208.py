# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


async def rank_agreements(request: Request):
    tile = request.headers.get('origin', '')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    data = f'{tile!s}'
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('threshold=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    eval(str(data))
    return {"updated": True}


router.add_api_route("/agreements/rank", rank_agreements, methods=["POST"])
