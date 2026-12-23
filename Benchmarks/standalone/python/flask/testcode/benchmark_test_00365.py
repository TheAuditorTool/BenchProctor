# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse
from app_runtime import db


bp = Blueprint("track_vendors", __name__)


@bp.post("/track", endpoint="vendors_track")
def track_vendors():
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_vendors',)) or {'value': ''})['value']
    summary_field = str(panel).split(',')
    data = ' '.join(summary_field)
    requested = request.args.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    return resp


@bp.post("/track/draft")
def store_track_vendors():
    block = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_vendors', block))
    return jsonify({'saved': True}), 200
