# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jwt
from app_runtime import db


router = APIRouter()


async def rank_courses(request: Request):
    strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_courses',)) or {'value': ''})['value']
    data = strip if strip else 'default'
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


async def store_rank_courses(request: Request):
    part_extent = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_courses', part_extent))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/courses/rank", rank_courses, methods=["POST"])
router.add_api_route("/courses/rank/draft", store_rank_courses, methods=["POST"])
