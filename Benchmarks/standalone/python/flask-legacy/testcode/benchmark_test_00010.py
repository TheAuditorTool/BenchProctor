# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("close_articles", __name__)


@bp.post("/close", endpoint="articles_close")
def close_articles():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    pending = list(str(forwarded_ip).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
