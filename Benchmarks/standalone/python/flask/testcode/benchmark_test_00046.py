# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from urllib.parse import unquote
from flask import Blueprint, request, jsonify


bp = Blueprint("duplicate_transfers", __name__)


@bp.post("/duplicate", endpoint="transfers_duplicate")
def duplicate_transfers():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = unquote(field_value)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
