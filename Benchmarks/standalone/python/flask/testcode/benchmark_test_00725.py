# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


class EstimateGuests(MethodView):
    def post(self):
        strip = request.files['upload'].filename
        strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
        data = '%s' % (strip,)
        db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return jsonify({"result": "success"})
