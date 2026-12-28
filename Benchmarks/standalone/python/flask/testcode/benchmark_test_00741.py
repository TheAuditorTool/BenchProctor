# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


class PriceInvoices(MethodView):
    def post(self):
        heading = request.files['upload'].filename
        heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
        data = '%s' % (heading,)
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return jsonify({"result": "success"})
