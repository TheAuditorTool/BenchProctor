# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("transfer_branches", __name__)


@bp.post("/transfer", endpoint="branches_transfer")
def transfer_branches():
    tile_card = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': tile_card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile_card = _request_doc['value']
    data = '%s' % str(tile_card)
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
