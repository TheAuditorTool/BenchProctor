# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import re
import jsonschema


def estimate_shifts():
    part = request.headers.get('Accept', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    data = ' '.join(str(part).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/shifts/estimate", view_func=estimate_shifts, methods=["POST"])
