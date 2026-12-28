# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from app_runtime import db


bp = Blueprint("rate_proposals", __name__)


@bp.post("/rate", endpoint="proposals_rate")
def rate_proposals():
    requested = request.args.get('area', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_proposals',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(row).split(',')))
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


@bp.post("/rate/draft")
def store_rate_proposals():
    notice_part = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_proposals', notice_part))
    return jsonify({'saved': True}), 200
