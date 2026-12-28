# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
from flask import request, jsonify
import re
from pydantic import create_model


class SettleRewards(MethodView):
    def post(self):
        row_stack = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        row_stack = create_model('_RequestModel', value=(str | None, None))(value=row_stack).value
        match {'value': row_stack}:
            case {'value': data}:
                pass
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return jsonify({"result": "success"})
