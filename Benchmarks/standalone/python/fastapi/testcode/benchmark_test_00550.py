# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db


router = APIRouter()


async def track_seasons(request: Request):
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_seasons',)) or {'value': ''})['value']
    data = '%s' % (panel,)
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%]+$")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


async def store_track_seasons(request: Request):
    caption_sheet = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_seasons', caption_sheet))
    return JSONResponse({'saved': True}, status_code=200)


router.add_api_route("/seasons/track", track_seasons, methods=["POST"])
router.add_api_route("/seasons/track/draft", store_track_seasons, methods=["POST"])
