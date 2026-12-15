# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from marshmallow import Schema, fields


class SettleWishlists(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
        if field_value:
            data = field_value
        else:
            data = ''
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
