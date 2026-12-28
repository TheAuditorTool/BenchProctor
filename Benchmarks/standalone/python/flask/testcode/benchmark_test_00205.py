# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


bp = Blueprint("split_deliveries", __name__)


@bp.post("/deliveries/split")
def split_deliveries():
    requested = request.args.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    detail = request.headers.get('X-Forwarded-For', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    def derive_lot(paragraph_extent):
        return paragraph_extent.strip()
    data = derive_lot(detail)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success", "page": requested})
