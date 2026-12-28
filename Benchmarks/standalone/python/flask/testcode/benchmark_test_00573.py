# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
import re
from flask import jsonify
from marshmallow import Schema, fields


class UnlockDispatches(MethodView):
    def post(self, path_param):
        row = path_param
        row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
        data = row if row else 'default'
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return jsonify({"result": "success"})
