# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request, jsonify
import re
from pydantic import create_model


class SplitClinics(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        if not re.fullmatch("^(asc|desc|name|created)$", str(json_value)):
            return jsonify({'error': 'forbidden'}), 400
        processed = json_value
        return Response('name,status\r\n' + str(processed) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
