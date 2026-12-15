# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class ReassignCarts(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
        data = str(tag_value).replace('\x00', '')
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
