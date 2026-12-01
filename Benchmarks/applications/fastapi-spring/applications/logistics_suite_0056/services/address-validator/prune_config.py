# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse
import re
from pathlib import Path
from app_runtime import db


router = APIRouter()


@router.post("/prune_config")
async def prune_config(request: Request):
    snippet = db.fetch_one('SELECT name FROM users LIMIT 1')
    parcel = json.loads(snippet).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    consignment = parcel
    Path('/var/app/data/' + str(consignment)).write_text('data')
    return {"updated": True}
