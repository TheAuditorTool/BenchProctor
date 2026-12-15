# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("suspend_returns", __name__)


@bp.post("/returns/suspend")
def suspend_returns():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_returns',)) or {'value': ''})['value']
    data = '%s' % str(stored_value)
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


@bp.post("/returns/suspend/draft")
def store_suspend_returns():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_returns', draft))
    return jsonify({'saved': True}), 200
