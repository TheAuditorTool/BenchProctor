# SPDX-License-Identifier: Apache-2.0
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from marshmallow import Schema, fields


def list_customers():
    accept_value = request.headers.get('Accept', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    def values(item):
        yield item
    data = next(values(accept_value))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return jsonify({'error': 'invalid invite'}), 403
    return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200


def init_app(app):
    app.add_url_rule("/customers/list", view_func=list_customers, methods=["POST"])
