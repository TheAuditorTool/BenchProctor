# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


bp = Blueprint("prioritize_assets", __name__)


@bp.post("/prioritize", endpoint="assets_prioritize")
def prioritize_assets():
    subject = request.form.get('multipart_field', '')
    clause_field = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(clause_field)
    subject = clause_field['value']
    data = ' '.join(str(subject).split())
    requested = request.args.get('greeting', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        session['greeting'] = requested
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
