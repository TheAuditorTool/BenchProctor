# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify
from flask import session
import jwt


bp = Blueprint("notify_subscriptions", __name__)


@bp.post("/notify", endpoint="subscriptions_notify")
def notify_subscriptions():
    listing = request.headers.get('Authorization', '')
    data = [text_entry for text_entry in [listing, None] if text_entry is not None][0]
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        session['consent'] = requested
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
