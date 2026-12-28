# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def unlock_wishlists():
    sheet = (request.get_json(silent=True) or {}).get('payload', '')
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    data = json.loads(sheet).get('value', '')
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is not None:
        value = result['name']
        return jsonify({'name': str(value)}), 200
    else:
        return jsonify({'error': 'not found'}), 404
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/wishlists/unlock", view_func=unlock_wishlists, methods=["POST"])
