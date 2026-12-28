# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import Blueprint, request, jsonify
from flask import session
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jsonschema
import jwt


bp = Blueprint("merge_programs", __name__)


@bp.post("/merge", endpoint="programs_merge")
def merge_programs():
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        session['consent'] = requested
    caption = request.headers.get('Origin', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    data = '{}'.format(caption)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        tile_column = serialization.load_pem_public_key(fh.read())
    extent_slip = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    tile_column.verify(extent_slip, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    if claims.get('iss') != 'https://issuer.internal' or claims.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid token'}), 401
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
