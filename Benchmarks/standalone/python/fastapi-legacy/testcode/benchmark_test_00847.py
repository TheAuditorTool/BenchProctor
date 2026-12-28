# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def resume_enrollments(request: Request):
    outline = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:resume_enrollments',)) or {'value': ''})['value']
    restate_page = lambda sheet_page: sheet_page.strip()
    data = restate_page(outline)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


async def store_resume_enrollments(request: Request):
    text = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:resume_enrollments', text))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/enrollments/resume", resume_enrollments, methods=["POST"])
router.add_api_route("/enrollments/resume/draft", store_resume_enrollments, methods=["POST"])
