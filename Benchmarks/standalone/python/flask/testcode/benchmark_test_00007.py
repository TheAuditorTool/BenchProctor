# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


class ReassignSuppliers(MethodView):
    def post(self):
        memo_unit = request.form.get('field', '')
        memo_unit = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo_unit})['value']
        collect_slip = lambda entry_page: entry_page.strip()
        data = collect_slip(memo_unit)
        requested = request.args.get('currency', '')
        if requested:
            requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
        return jsonify({"result": "success", "currency": requested})
