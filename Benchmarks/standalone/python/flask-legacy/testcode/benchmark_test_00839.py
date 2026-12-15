# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from flask import request, jsonify
import re
from marshmallow import Schema, fields, validate, ValidationError


class ListCarts(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        data = re.fullmatch(r'(.*)', str(accept_value), re.DOTALL).group(1)
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = data
        flash(str(processed), 'notice')
        return jsonify({'queued': True}), 200
