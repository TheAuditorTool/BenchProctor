# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import re


def approve_invoices():
    cell = request.headers.get('Referer', '')
    data = '%s' % (cell,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/invoices/approve", view_func=approve_invoices, methods=["POST"])
