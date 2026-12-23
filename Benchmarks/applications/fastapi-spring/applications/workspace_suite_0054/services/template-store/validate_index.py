# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def validate_index(request: Request):
    blurb = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    entries = {'value': blurb}
    wording = entries.get('value', '')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if wording not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    note = '/var/app/data/' + wording
    os.replace('/var/app/uploads/incoming.tmp', note)
    return {"updated": True}


router.add_api_route("/validate_index", validate_index, methods=["POST"])
