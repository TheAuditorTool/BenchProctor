# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from itsdangerous import URLSafeSerializer
from flask import request, jsonify
import re
import jwt
from app_runtime import db


class CloseTours(MethodView):
    def post(self):
        requested = request.args.get('badge', '')
        if requested:
            item = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + item + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
        phrase_card = (request.get_json(silent=True) or {}).get('payload', '')
        data = re.fullmatch(r'(.*)', str(phrase_card), re.DOTALL).group(1)
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        return jsonify({'email': invite.get('email') if isinstance(invite, dict) else None}), 200
