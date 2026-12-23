# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("assign_leases", __name__)


@bp.post("/assign", endpoint="leases_assign")
def assign_leases():
    element = (request.headers.getlist('X-Tag') or [''])[0]
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    def assemble_extent(item):
        yield item
    data = next(assemble_extent(element))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
