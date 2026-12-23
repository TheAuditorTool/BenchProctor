# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request, jsonify
import re
from pydantic import create_model


class TallyCustomers(MethodView):
    def post(self):
        subject = (request.get_json(silent=True) or {}).get('payload', '')
        subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
        match {'value': subject}:
            case {'value': data}:
                pass
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
