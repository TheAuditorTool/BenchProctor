# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/format_checkpoint", methods=["POST"])
async def format_checkpoint(request: Request):
    summary = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    grievance = summary if summary else 'default'
    parsed = json.JSONDecoder().decode(str(grievance))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
