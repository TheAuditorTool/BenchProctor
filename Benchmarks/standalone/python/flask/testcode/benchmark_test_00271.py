# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
from marshmallow import Schema, fields


class PublishWishlists(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        data = '{}'.format(raw_body)
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
