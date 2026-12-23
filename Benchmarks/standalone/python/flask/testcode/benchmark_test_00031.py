# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse
from app_runtime import db


bp = Blueprint("duplicate_parcels", __name__)


@bp.post("/parcels/duplicate")
def duplicate_parcels():
    tile = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_parcels',)) or {'value': ''})['value']
    extent_sheet = str(tile).split(',')
    data = ' '.join(extent_sheet)
    requested = request.args.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    return resp


@bp.post("/parcels/duplicate/draft")
def store_duplicate_parcels():
    segment = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_parcels', segment))
    return jsonify({'saved': True}), 200
