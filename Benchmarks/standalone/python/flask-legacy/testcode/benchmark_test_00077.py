# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


bp = Blueprint("tally_coupons", __name__)


@bp.post("/tally", endpoint="coupons_tally")
def tally_coupons():
    block = request.headers.get('Authorization', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = bytes.fromhex(block).decode('utf-8', 'ignore')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
