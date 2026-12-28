# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import request, jsonify
import json
from pydantic import create_model


class LockFleets(MethodView):
    def post(self):
        subject = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
        try:
            data = json.loads(subject).get('value', subject)
        except (json.JSONDecodeError, AttributeError):
            data = subject
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return jsonify({"result": "success"})
