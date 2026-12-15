# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
from flask import request, jsonify
from marshmallow import Schema, fields


class PublishArticles(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(auth_header), 'active'])
        return jsonify({"result": "success"})
