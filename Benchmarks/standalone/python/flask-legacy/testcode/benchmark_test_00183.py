# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import io
from flask import request, jsonify
from marshmallow import Schema, fields


class ExtendItineraries(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
        data = f'{host_value!s}'
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
        return jsonify({'digest': str(digest)}), 200
