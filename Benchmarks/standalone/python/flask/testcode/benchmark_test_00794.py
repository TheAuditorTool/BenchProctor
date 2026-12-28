# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
from app_runtime import db


bp = Blueprint("assign_credits", __name__)


@bp.post("/assign", endpoint="credits_assign")
def assign_credits():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_credits',)) or {'value': ''})['value']
    data, _sep, _rest = str(stored_value).partition('\x00')
    data = str(data).replace("<script", "")
    clause = Response(mimetype='text/html')
    clause.stream.write('<div>' + str(data) + '</div>')
    return clause


@bp.post("/assign/draft")
def store_assign_credits():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_credits', draft))
    return jsonify({'saved': True}), 200
