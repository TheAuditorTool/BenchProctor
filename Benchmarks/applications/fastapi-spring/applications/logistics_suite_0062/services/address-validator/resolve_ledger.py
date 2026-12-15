# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import os
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


async def resolve_ledger(request: Request):
    tagline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parcel = base64.b64decode(tagline).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    consignment = parcel
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(consignment))
    return {"updated": True}


router.add_api_route("/resolve_ledger", resolve_ledger, methods=["POST"])
