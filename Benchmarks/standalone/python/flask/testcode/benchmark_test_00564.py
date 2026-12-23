# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("estimate_promotions", __name__)


@bp.post("/estimate", endpoint="promotions_estimate")
def estimate_promotions():
    requested = request.args.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
    sheet = request.form.get('field', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    data, memo_record, extent = str(sheet).partition('\x00')
    element = str(data)
    if element[:1] in ('=', '+', '-', '@', '\t', '\r'):
        element = "'" + element
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([element, 'active'])
    return jsonify({"result": "success", "signature": requested})
