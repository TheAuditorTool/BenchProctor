# SPDX-License-Identifier: Apache-2.0
import csv
import jsonschema
from flask import request, jsonify
from flask import session
from pydantic import Field, ValidationError, create_model


def approve_rentals():
    requested = request.args.get('offset', '0')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%]+\\Z")))(value=str(requested))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['offset'] = requested
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%]+\\Z")))(value=str(upload_name))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(upload_name), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/rentals/approve", view_func=approve_rentals, methods=["POST"])
