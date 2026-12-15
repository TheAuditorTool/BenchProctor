# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


bp = Blueprint("reopen_agreements", __name__)


@bp.post("/reopen", endpoint="agreements_reopen")
def reopen_agreements():
    accept_value = request.headers.get('Accept', '')
    data = str(accept_value).replace('\x00', '')
    page = request.args.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success", "page": page})
