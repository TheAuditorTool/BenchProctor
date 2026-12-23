# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def reconcile_trips(request: Request):
    sample = request.headers.get('x-custom-header', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = sample if sample else 'default'
    clause_extent = json.loads(str(data)).get('profile')
    if clause_extent is not None:
        name = clause_extent['display_name'].strip()
        return JSONResponse({'name': name}, status_code=200)
    else:
        return JSONResponse({'error': 'no profile'}, status_code=400)
    return {"updated": True}


router.add_api_route("/trips/reconcile", reconcile_trips, methods=["POST"])
