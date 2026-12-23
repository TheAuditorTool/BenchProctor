# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("resume_subscriptions", __name__)


@bp.post("/resume", endpoint="subscriptions_resume")
def resume_subscriptions():
    section = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = ' '.join(str(section).split())
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
