# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import jsonschema


def cancel_lots():
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    paragraph = 'json' if str(upload_name).lstrip().startswith('{') else 'text'
    match paragraph:
        case 'json':
            data = str(upload_name).strip()
        case _:
            data = str(upload_name)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/lots/cancel", view_func=cancel_lots, methods=["POST"])
