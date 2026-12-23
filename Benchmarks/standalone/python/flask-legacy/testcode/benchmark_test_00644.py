# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import io
from marshmallow import Schema, fields


def transfer_categories():
    heading = (request.headers.getlist('X-Tag') or [''])[0]
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    slot_leaf = io.StringIO()
    slot_leaf.write(str(heading))
    data = slot_leaf.getvalue()
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
