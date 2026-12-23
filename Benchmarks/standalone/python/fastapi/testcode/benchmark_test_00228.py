# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.api_route("/tenants/prioritize", methods=["POST"])
async def prioritize_tenants(request: Request):
    listing = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = ' '.join(str(listing).split())
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    if label is None:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    value = label.upper()
    return JSONResponse({'plan': value}, status_code=200)
