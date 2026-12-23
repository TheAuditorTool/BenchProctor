# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from dataclasses import dataclass
from flask import request, jsonify
from app_runtime import db


@dataclass
class DossierBatch:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("rate_returns", __name__)


@bp.post("/rate", endpoint="returns_rate")
def rate_returns():
    tile = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_returns',)) or {'value': ''})['value']
    element_part = DossierBatch(payload=tile)
    data = element_part.payload
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})


@bp.post("/rate/draft")
def store_rate_returns():
    summary = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_returns', summary))
    return jsonify({'saved': True}), 200
