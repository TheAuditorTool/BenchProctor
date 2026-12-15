# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import io
from urllib.parse import unquote
from flask import request, jsonify
from marshmallow import Schema, fields


class DetailWorkorders(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        data = unquote(multipart_value)
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
        return jsonify({'digest': str(digest)}), 200
