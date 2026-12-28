# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("price_teams", __name__)


@bp.post("/teams/price")
def price_teams():
    piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_teams',)) or {'value': ''})['value']
    data = str(piece).replace('\x00', '')
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})


@bp.post("/teams/price/draft")
def store_price_teams():
    phrase_card = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_teams', phrase_card))
    return jsonify({'saved': True}), 200
