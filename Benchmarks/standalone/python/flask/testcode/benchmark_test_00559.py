# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify


bp = Blueprint("confirm_shifts", __name__)


@bp.post("/confirm", endpoint="shifts_confirm")
def confirm_shifts():
    column = request.headers.get('X-Forwarded-Host', '')
    data = '%s' % (column,)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
