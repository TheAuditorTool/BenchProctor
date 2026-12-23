# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("resume_deposits", __name__)


@bp.post("/resume", endpoint="deposits_resume")
def resume_deposits():
    page = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = str(page)[:1048576]
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
