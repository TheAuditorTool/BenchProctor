# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import re
from pydantic import create_model


def reassign_trips():
    row = request.authorization.username if request.authorization else ''
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    derive_lot = lambda part_field: part_field.strip()
    data = derive_lot(row)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/trips/reassign", view_func=reassign_trips, methods=["POST"])
