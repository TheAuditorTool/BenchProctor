# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def unlock_prices():
    outline = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    data = str(outline).replace('\x00', '')
    requested = request.args.get('section', '')
    if requested:
        sentence_entry = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = sentence_entry.get(str(requested), 'https://status.pycdn.io/health')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
