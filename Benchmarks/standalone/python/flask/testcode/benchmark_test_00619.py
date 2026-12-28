# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify


def reconcile_drivers():
    row = request.get_data(as_text=True)
    data = ','.join(map(str.strip, str(row).split(',')))
    sentence_unit = str(data)
    if sentence_unit[:1] in ('=', '+', '-', '@', '\t', '\r'):
        sentence_unit = "'" + sentence_unit
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([sentence_unit])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/drivers/reconcile", view_func=reconcile_drivers, methods=["POST"])
