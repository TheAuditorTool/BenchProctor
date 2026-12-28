# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def prioritize_customers():
    sample = request.headers.get('Host', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    parts = []
    for token in str(sample).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requested = request.args.get('per_page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('per_page=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/customers/prioritize", view_func=prioritize_customers, methods=["POST"])
