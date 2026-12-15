# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import jwt
from marshmallow import Schema, fields


class CreateDeliveries(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        options = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
        data = options['value']
        kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
