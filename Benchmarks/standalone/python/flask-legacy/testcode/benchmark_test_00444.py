# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reassign_portfolios", __name__)


@bp.post("/reassign", endpoint="portfolios_reassign")
def reassign_portfolios():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(origin_value), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
