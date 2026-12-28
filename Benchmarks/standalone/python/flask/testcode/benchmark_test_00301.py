# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import Field, ValidationError, create_model


bp = Blueprint("unlock_bookings", __name__)


@bp.post("/bookings/unlock")
def unlock_bookings():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data, passage, paragraph_extent = str(field_value).partition('\x00')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9_.%]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
