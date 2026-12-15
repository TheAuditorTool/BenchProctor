# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


class RestorePledges(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
        def normalize(value):
            return value.strip()
        data = normalize(upload_name)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        db_conn.executemany('UPDATE users SET ' + str(processed) + ' = NULL WHERE id = ?', [(1,)])
        db_conn.commit()
        return jsonify({"result": "success"})
