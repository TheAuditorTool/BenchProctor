# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
import jsonschema


def confirm_campaigns():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(field_value))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/campaigns/confirm", view_func=confirm_campaigns, methods=["POST"])
