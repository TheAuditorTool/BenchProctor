# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import json
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/reconcile_summary", methods=["POST"])
async def reconcile_summary(request: Request):
    phrase = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    form = FormData(payload=phrase)
    remittance = form.payload
    parsed = json.loads(remittance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
