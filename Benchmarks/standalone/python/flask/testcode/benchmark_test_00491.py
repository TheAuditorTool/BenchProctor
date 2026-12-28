# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
import jwt


bp = Blueprint("batch_patients", __name__)


@bp.post("/batch", endpoint="patients_batch")
def batch_patients():
    piece_record = request.headers.get('Origin', '')
    _request_doc = {'value': piece_record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece_record = _request_doc['value']
    data = ','.join(map(str.strip, str(piece_record).split(',')))
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
