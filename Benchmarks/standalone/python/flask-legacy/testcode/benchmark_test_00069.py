# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
import jsonschema


bp = Blueprint("resume_reviews", __name__)


@bp.post("/resume", endpoint="reviews_resume")
def resume_reviews():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    parts = str(origin_value).split(',')
    data = ' '.join(parts)
    page = request.args.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success", "page": page})
