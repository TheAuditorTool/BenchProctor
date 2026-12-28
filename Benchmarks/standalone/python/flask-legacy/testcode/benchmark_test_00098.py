# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("lock_contracts", __name__)


@bp.post("/lock", endpoint="contracts_lock")
def lock_contracts():
    draft = request.headers.get('X-Custom-Header', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    data = '%s' % (draft,)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
