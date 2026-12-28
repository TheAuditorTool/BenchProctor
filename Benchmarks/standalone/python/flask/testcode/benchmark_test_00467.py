# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


bp = Blueprint("publish_ratings", __name__)


@bp.post("/ratings/publish")
def publish_ratings():
    requested = request.args.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    element = request.headers.get('X-Forwarded-For', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    def deliver_tile(passage_extent):
        return passage_extent.strip()
    data = deliver_tile(element)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success", "page": requested})
