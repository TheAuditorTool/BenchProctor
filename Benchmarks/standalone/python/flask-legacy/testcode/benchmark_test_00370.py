# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from pydantic import create_model


def rank_wishlists():
    field = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = ' '.join(str(field).split())
    signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
