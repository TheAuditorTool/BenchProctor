# SPDX-License-Identifier: Apache-2.0
from flask import session
import jsonschema
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


def split_agreements():
    text = request.form.get('multipart_field', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    def arrange_row(title_tile):
        yield title_tile
    data = next(arrange_row(text))
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.\\-]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})
