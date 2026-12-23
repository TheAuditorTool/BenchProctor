# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("suspend_milestones", __name__)


@bp.post("/suspend", endpoint="milestones_suspend")
def suspend_milestones():
    fragment = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    data = str(fragment)[:1048576]
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
