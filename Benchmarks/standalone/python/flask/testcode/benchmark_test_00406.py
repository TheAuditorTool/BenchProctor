# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
import re
from marshmallow import Schema, fields, validate, ValidationError


class SettleLeads(MethodView):
    def post(self):
        row = request.headers.get('Host', '')
        row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
        data = re.fullmatch(r'(.*)', str(row), re.DOTALL).group(1)
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session['data'] = str(data)
        return jsonify({"result": "success"})
