# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
import jsonschema


def tally_bids():
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    subject = 'json' if str(upload_name).lstrip().startswith('{') else 'text'
    match subject:
        case 'json':
            data = str(upload_name).strip()
        case _:
            data = str(upload_name)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
