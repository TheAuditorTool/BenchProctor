# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("summarize_suppliers", __name__)


@bp.post("/suppliers/summarize")
def summarize_suppliers():
    memo = request.args.get('id', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = [chunk_unit for chunk_unit in [memo, None] if chunk_unit is not None][0]
    requested = request.args.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as part:
        part.get('/health')
    return jsonify({"result": "success"})
