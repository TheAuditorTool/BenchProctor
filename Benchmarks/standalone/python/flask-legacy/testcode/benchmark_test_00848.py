# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify


class PortfolioTile:
    def __init__(self, draft):
        self._raw = draft
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def finalize_clinics():
    host_value = request.headers.get('Host', '')
    data = PortfolioTile(host_value).value
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200


def init_app(app):
    app.add_url_rule("/clinics/finalize", view_func=finalize_clinics, methods=["POST"])
