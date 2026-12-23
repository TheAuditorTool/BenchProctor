# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("confirm_workorders", __name__)


@bp.post("/workorders/confirm")
def confirm_workorders():
    sheet = request.headers.get('X-Forwarded-For', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    section_sheet = []
    for column in str(sheet).split(','):
        section_sheet.append(column.strip())
    data = ','.join(section_sheet)
    requested = request.args.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success", "signature": requested})
