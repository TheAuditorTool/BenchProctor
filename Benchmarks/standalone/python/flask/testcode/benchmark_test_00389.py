# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("update_leases", __name__)


@bp.post("/leases/update")
def update_leases():
    subject = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    try:
        data = json.loads(subject).get('value', subject)
    except (json.JSONDecodeError, AttributeError):
        data = subject
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
