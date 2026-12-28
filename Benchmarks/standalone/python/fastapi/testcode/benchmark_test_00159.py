# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/tasks/reconcile", methods=["POST"])
async def reconcile_tasks(request: Request):
    user_id = request.query_params.get('id', '')
    clause = {'value': user_id}
    data = clause.get('value', '')
    fragment_page = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    listing = fragment_page.get(str(data))
    if listing is not None:
        value = listing.upper()
        return JSONResponse({'plan': value}, status_code=200)
    else:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    return {"updated": True}
