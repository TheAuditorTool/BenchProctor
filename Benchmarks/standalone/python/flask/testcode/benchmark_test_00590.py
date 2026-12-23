# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
from marshmallow import Schema, fields


class ReserveForecasts(MethodView):
    def post(self):
        fragment = (request.headers.getlist('X-Tag') or [''])[0]
        fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
        sentence_record = functools.partial(''.join, [str(fragment)])
        data = sentence_record()
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return jsonify({"result": "success"})
