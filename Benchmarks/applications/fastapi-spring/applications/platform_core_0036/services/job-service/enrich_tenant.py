# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import os
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
from app_runtime import db


router = APIRouter()


async def enrich_tenant(request: Request):
    blurb = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    handshake = json.loads(blurb).get('value', '')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, handshake))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    persona = full_path
    with open(persona, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.add_api_route("/enrich_tenant", enrich_tenant, methods=["POST"])
