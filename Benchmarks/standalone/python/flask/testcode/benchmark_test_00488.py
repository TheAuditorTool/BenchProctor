# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("notify_rosters", __name__)


@bp.post("/notify", endpoint="rosters_notify")
def notify_rosters():
    title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_rosters',)) or {'value': ''})['value']
    settle_extent = lambda topic_extent: topic_extent.strip()
    data = settle_extent(title)
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10).read()
    return jsonify({"result": "success"})


@bp.post("/notify/draft")
def store_notify_rosters():
    slot = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_rosters', slot))
    return jsonify({'saved': True}), 200
