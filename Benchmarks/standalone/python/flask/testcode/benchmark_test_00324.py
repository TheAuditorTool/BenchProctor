# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import Blueprint, request, jsonify


bp = Blueprint("close_pledges", __name__)


@bp.post("/close", endpoint="pledges_close")
def close_pledges():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    def values(item):
        yield item
    data = next(values(tag_header))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
