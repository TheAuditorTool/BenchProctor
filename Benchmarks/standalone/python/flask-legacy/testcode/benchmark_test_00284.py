# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
import functools
from marshmallow import Schema, fields
from app_runtime import db


class MergeCategories(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
        assemble = functools.partial(''.join, [str(upload_name)])
        data = assemble()
        if session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return jsonify({'record': dict(record) if record else None}), 200
