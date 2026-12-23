# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class ArchiveGrants(MethodView):
    def post(self):
        section = request.headers.get('Accept', '')
        section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
        data, summary_record, card = str(section).partition('\x00')
        sheet = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        value = (sheet or {'name': 'anonymous'})['name']
        return jsonify({'name': str(value)}), 200
