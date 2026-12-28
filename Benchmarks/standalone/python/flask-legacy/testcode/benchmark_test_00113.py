# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import jsonschema
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields, validate, ValidationError


bp = Blueprint("prioritize_benefits", __name__)


@bp.post("/benefits/prioritize")
def prioritize_benefits():
    portion = request.headers.get('User-Agent', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    match {'value': portion}:
        case {'value': data}:
            pass
    requested = request.args.get('limit', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session['limit'] = requested
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
