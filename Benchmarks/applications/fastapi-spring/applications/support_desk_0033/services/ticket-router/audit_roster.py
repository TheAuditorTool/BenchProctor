# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/audit_roster", methods=["POST"])
async def audit_roster(request: Request):
    tagline = (await request.form()).get('field', '')
    inquiry = str(tagline)[:1048576]
    parsed = json.loads(inquiry)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
