# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify
from app_runtime import db


bp = Blueprint("reopen_addresses", __name__)


@bp.post("/addresses/reopen")
def reopen_addresses():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_addresses',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(processed) + '</div>')
    return resp


@bp.post("/addresses/reopen/draft")
def store_reopen_addresses():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_addresses', draft))
    return jsonify({'saved': True}), 200
