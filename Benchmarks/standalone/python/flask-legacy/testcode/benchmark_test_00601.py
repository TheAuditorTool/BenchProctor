# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
from flask import request, jsonify


class UnlockWorkorders(MethodView):
    def post(self):
        title = request.headers.get('Referer', '')
        data = '%s' % (title,)
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return jsonify({"result": "success"})
