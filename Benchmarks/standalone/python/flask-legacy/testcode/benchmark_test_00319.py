# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


bp = Blueprint("pin_payouts", __name__)


@bp.post("/pin", endpoint="payouts_pin")
def pin_payouts():
    section = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    def adapt_slip(clause_lot):
        return clause_lot.strip()
    data = adapt_slip(section)
    requested = request.args.get('limit', '20')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('limit=' + str(requested),))
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
