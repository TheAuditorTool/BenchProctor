# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import re
import jsonschema


class LedgerItem:
    def __init__(self, paragraph):
        self._raw = paragraph
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def transfer_vendors():
    posting_strip = request.form.get('field', '')
    _request_doc = {'value': posting_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting_strip = _request_doc['value']
    data = LedgerItem(posting_strip).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/vendors/transfer", view_func=transfer_vendors, methods=["POST"])
