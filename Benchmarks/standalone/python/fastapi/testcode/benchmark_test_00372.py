# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import urllib.parse
from app_runtime import db


router = APIRouter()


@router.api_route("/teams/list", methods=["POST"])
async def list_teams(request: Request):
    extent = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_teams',)) or {'value': ''})['value']
    parts = str(extent).split(',')
    data = ' '.join(parts)
    requested = request.query_params.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    return resp


@router.api_route("/teams/list/draft", methods=["POST"])
async def store_list_teams(request: Request):
    snapshot_unit = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_teams', snapshot_unit))
    return JSONResponse({'saved': True}, status_code=200)
