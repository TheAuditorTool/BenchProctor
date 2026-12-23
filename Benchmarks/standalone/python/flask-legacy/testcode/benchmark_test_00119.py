# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


def prioritize_locations():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%\\-]+\\Z")))(value=str(upload_text))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (upload_text,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/locations/prioritize", view_func=prioritize_locations, methods=["POST"])
