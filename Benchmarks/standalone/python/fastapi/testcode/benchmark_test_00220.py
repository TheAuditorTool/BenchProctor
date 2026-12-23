# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/bids/unlock", methods=["POST"])
async def unlock_bids(request: Request):
    excerpt = request.query_params.get('id', '')
    try:
        data = json.loads(excerpt).get('value', excerpt)
    except (json.JSONDecodeError, AttributeError):
        data = excerpt
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
