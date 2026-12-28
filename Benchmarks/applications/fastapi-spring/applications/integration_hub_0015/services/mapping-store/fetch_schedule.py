# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from app_runtime import db


router = APIRouter()


@router.api_route("/fetch_schedule", methods=["POST"])
async def fetch_schedule(request: Request):
    note = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    try:
        handshake = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        handshake = note
    parsed = json.loads(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
