# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class ActivateCredits(MethodView):
    def post(self):
        card = request.headers.get('Accept', '')
        card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
        data, strip_group, topic = str(card).partition('\x00')
        section = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        value = section['name']
        return jsonify({'name': str(value)}), 200
