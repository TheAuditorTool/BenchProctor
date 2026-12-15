# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from pydantic import create_model


class PauseVouchers(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        return Response('name,status\r\n' + str(nested_value) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
