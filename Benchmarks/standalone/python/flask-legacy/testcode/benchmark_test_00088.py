# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify


def confirm_transfers():
    xml_value = request.get_data(as_text=True)
    data = str(xml_value)[:1048576]
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
