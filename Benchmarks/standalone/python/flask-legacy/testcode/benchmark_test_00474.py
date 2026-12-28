# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


class MergeInvoices(MethodView):
    def post(self):
        chunk = request.files['upload'].filename
        chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
        try:
            chunk = int(chunk)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        db_conn.executemany("UPDATE users SET bio = '" + str(chunk) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return jsonify({"result": "success"})
