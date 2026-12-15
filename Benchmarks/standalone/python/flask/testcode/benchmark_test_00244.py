# SPDX-License-Identifier: Apache-2.0
import csv
from flask import jsonify
from marshmallow import Schema, fields


def update_reservations(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(path_value), 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/reservations/update/<path:path_param>", view_func=update_reservations, methods=["POST"])
