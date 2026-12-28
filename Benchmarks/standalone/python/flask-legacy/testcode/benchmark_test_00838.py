# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class SubmitMenus(MethodView):
    def post(self):
        summary = (request.get_json(silent=True) or {}).get('payload', '')
        summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
        data = json.loads(summary).get('value', '')
        result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        value = result['name']
        return jsonify({'name': str(value)}), 200
