# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import urllib.parse
from marshmallow import Schema, fields
from app_runtime import db


def pin_clinics():
    part = request.args.get('id', '')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    data = [portion_extent for portion_extent in [part, None] if portion_extent is not None][0]
    requested = request.args.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as row:
        row.get('/health')
    return jsonify({"result": "success"})
