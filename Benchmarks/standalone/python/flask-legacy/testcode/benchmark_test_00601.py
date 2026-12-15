# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
import jsonschema


def finalize_campaigns():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    parts = str(accept_value).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(processed), 'status': 'active'}])
    return jsonify({"result": "success"})
