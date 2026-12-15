# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import csv
from flask import request, jsonify


class ResumeGuests(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        cell = str(xml_value)
        if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
            cell = "'" + cell
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([cell, 'active'])
        return jsonify({"result": "success"})
