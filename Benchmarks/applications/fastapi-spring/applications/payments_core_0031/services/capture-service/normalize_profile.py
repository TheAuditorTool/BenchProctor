# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/normalize_profile", methods=["POST"])
async def normalize_profile(request: Request):
    notice = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    disbursement = ','.join(parts)
    parsed = json.loads(disbursement)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
