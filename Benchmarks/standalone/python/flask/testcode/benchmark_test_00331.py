# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
from marshmallow import Schema, fields


class ReviewRosters(MethodView):
    def post(self):
        passage = request.headers.get('X-Custom-Header', '')
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        title_strip = {'value': passage}
        data = title_strip.get('value', '')
        timeit.timeit(stmt=str(data), number=1)
        return jsonify({"result": "success"})
