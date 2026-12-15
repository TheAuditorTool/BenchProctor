# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class TrackJobs(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
        data = RequestPayload(upload_name).value
        requested = int(str(data))
        exact = requested + 1
        if not -2147483648 <= exact <= 2147483647:
            return jsonify({'error': 'requested size too large'}), 400
        allocated = exact
        return jsonify({'allocated': int(allocated)}), 200
