# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def audit_config(request: Request):
    tagline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    def normalize(value):
        return value.strip()
    parcel = normalize(tagline)
    documents = [json.loads(line) for line in str(parcel).splitlines() if line.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/audit_config", audit_config, methods=["POST"])
