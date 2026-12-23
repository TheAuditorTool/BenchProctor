# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


class ExtendContacts(MethodView):
    def post(self):
        summary = (request.get_json(silent=True) or {}).get('payload', '')
        summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
        parts = []
        for token in str(summary).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
        return jsonify({"result": "success"})
