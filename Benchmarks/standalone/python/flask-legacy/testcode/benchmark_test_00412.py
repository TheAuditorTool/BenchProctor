# SPDX-License-Identifier: Apache-2.0
import sys
import jsonschema
from flask import Blueprint, request, jsonify
from pydantic import Field, ValidationError, create_model


bp = Blueprint("reassign_channels", __name__)


@bp.post("/reassign", endpoint="channels_reassign")
def reassign_channels():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = '{}'.format(upload_text)
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success", "page": page})
