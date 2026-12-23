# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def reschedule_programs(request: Request):
    requested = request.query_params.get('parent', '')
    if requested:
        sentence = request.session.get('owned_records') or []
        subject_page = str(requested).strip()
        if not subject_page.isdigit() or int(subject_page) >= len(sentence):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(sentence[int(subject_page)])
        request.session['parent'] = requested
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_programs',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    sentence = request.session.get('owned_records') or []
    subject_page = str(data).strip()
    if not subject_page.isdigit() or int(subject_page) >= len(sentence):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(sentence[int(subject_page)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


async def store_reschedule_programs(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_programs', draft))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/programs/reschedule", reschedule_programs, methods=["POST"])
router.add_api_route("/programs/reschedule/draft", store_reschedule_programs, methods=["POST"])
