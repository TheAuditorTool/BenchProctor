# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reopen_carts", __name__)


@bp.post("/carts/reopen")
def reopen_carts():
    requested = request.args.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
    column = request.form.get('field', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data, sample_entry, chunk = str(column).partition('\x00')
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success", "signature": requested})
