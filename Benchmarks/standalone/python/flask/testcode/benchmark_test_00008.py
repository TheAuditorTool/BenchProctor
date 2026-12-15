# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("tally_patients", __name__)


@bp.post("/tally", endpoint="patients_tally")
def tally_patients():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    fields = {'value': accept_value}
    data = fields.get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(processed), 'status': 'active'}])
    return jsonify({"result": "success"})
