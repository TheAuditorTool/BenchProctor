# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import jsonschema
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields, validate, ValidationError


bp = Blueprint("transfer_terms", __name__)


@bp.post("/terms/transfer")
def transfer_terms():
    remark = request.headers.get('User-Agent', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    match {'value': remark}:
        case {'value': data}:
            pass
    requested = request.args.get('limit', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session['limit'] = requested
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
