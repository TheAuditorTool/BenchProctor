# SPDX-License-Identifier: Apache-2.0
import csv
from flask import jsonify
from marshmallow import Schema, fields


def close_memberships(path_param):
    paragraph = path_param
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    remark_tile = str(paragraph).split(',')
    data = ' '.join(remark_tile)
    page = str(data)
    if page[:1] in ('=', '+', '-', '@', '\t', '\r'):
        page = "'" + page
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([page, 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/memberships/close/<path:path_param>", view_func=close_memberships, methods=["POST"])
