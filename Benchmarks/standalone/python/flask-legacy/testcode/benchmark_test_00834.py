# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request, jsonify
import re
from marshmallow import Schema, fields


class RankExpenses(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
        data = f'{host_value!s}'
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        return Response('name,status\r\n' + str(processed) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
