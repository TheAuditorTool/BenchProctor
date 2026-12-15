# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from marshmallow import Schema, fields


class SuspendClaims(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        data = ' '.join(str(multipart_value).split())
        match = re.match(r'^[^@]+@([^@]+)$', str(data))
        if match is None:
            return jsonify({'error': 'not an email address'}), 400
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
