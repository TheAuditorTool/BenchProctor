# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("create_reviews", __name__)


@bp.post("/reviews/create")
def create_reviews():
    sample_stack = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    sample_stack = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample_stack})['value']
    data = str(sample_stack).replace('\x00', '')
    requested = request.args.get('section', '')
    if requested:
        subject_field = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = subject_field.get(str(requested), 'https://status.pycdn.io/health')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
