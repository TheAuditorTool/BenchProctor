# SPDX-License-Identifier: Apache-2.0
import csv
import re
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class BookletBlock:
    payload: str
    content_type: str = 'text/plain'

def archive_installments():
    portion = request.headers.get('User-Agent', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    strip_sheet = BookletBlock(payload=portion)
    data = strip_sheet.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/installments/archive", view_func=archive_installments, methods=["POST"])
