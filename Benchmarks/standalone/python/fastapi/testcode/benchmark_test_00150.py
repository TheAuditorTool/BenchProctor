# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import random
import string
from fastapi.responses import JSONResponse
import hashlib
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/submit")
async def submit_projects(request: Request):
    cell = (await request.body()).decode('utf-8')
    row_field = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(row_field)
    cell = row_field['value']
    unfold_group = lambda section: section.strip()
    data = unfold_group(cell)
    memo = list(string.ascii_letters + string.digits)
    random.SystemRandom().shuffle(memo)
    token = ''.join(memo[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JSONResponse({'reset': 'sent'}, status_code=200)
