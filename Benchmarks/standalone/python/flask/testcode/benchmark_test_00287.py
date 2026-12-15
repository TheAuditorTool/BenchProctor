# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify


bp = Blueprint("schedule_contacts", __name__)


@bp.post("/schedule", endpoint="contacts_schedule")
def schedule_contacts():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    fields = {'value': forwarded_host}
    data = fields.get('value', '')
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
