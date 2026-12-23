# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
import io
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


class ShowAllocations(MethodView):
    def post(self):
        section = request.cookies.get('session_token', '')
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        excerpt_card = io.StringIO()
        excerpt_card.write(str(section))
        data = excerpt_card.getvalue()
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return jsonify({"result": "success"})
