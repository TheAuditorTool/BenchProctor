# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/trips/rate", methods=["POST"])
async def rate_trips(request: Request):
    clause = (request.headers.getlist('x-tag') or [''])[0]
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = [listing_part for listing_part in [clause, None] if listing_part is not None][0]
    requested = request.query_params.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True, "dry_run": requested}
