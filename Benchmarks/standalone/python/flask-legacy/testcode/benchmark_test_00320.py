# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("reschedule_periods", __name__)


@bp.post("/reschedule", endpoint="periods_reschedule")
def reschedule_periods():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_periods',)) or {'value': ''})['value']
    data = '%s' % str(stored_value)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success"})


@bp.post("/reschedule/draft")
def store_reschedule_periods():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_periods', draft))
    return jsonify({'saved': True}), 200
