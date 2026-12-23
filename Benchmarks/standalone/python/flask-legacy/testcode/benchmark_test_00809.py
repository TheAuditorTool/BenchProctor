# SPDX-License-Identifier: Apache-2.0
import csv
from flask import jsonify
from marshmallow import Schema, fields


def track_portfolios(path_param):
    heading = path_param
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    cell_slip = str(heading).split(',')
    data = ' '.join(cell_slip)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/portfolios/track/<path:path_param>", view_func=track_portfolios, methods=["POST"])
