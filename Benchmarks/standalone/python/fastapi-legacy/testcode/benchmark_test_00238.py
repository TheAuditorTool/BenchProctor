# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


async def batch_courses(request: Request):
    content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_courses',)) or {'value': ''})['value']
    requested = request.query_params.get('signature', '')
    if requested:
        requested = html.escape(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(content)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(content) + '</div>']), media_type='text/html')


async def store_batch_courses(request: Request):
    draft_field = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_courses', draft_field))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/courses/batch", batch_courses, methods=["POST"])
router.add_api_route("/courses/batch/draft", store_batch_courses, methods=["POST"])
