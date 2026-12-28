# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
import jsonschema
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


bp = Blueprint("settle_facilities", __name__)


@bp.post("/facilities/settle")
def settle_facilities():
    row = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = ' '.join(str(row).split())
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.\\-]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
