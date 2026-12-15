# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


class BatchTeams(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%]+\\Z")))(value=str(header_value))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = header_value
        return Response('name,status\r\n' + str(processed) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
