# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class ScheduleRatings(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
        options = {'value': '', 'mode': 'plain'} | {'value': accept_value}
        data = options['value']
        result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        value = (result or {'name': 'anonymous'})['name']
        return jsonify({'name': str(value)}), 200
