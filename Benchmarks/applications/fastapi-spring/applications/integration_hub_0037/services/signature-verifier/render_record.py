# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def render_record(request: Request):
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    handshake = ' '.join(str(heading).split())
    parsed = yaml.safe_load(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/render_record")(render_record)
