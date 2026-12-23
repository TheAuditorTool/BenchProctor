# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
import os
from flask import request, jsonify
from flask import session
import functools
from marshmallow import Schema, fields


class RankRegistrations(MethodView):
    def post(self):
        requested = request.args.get('consent', '')
        if requested:
            snapshot = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + snapshot + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            session['consent'] = requested
        phrase_tile = request.headers.get('Accept', '')
        phrase_tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase_tile})['value']
        field = functools.partial(''.join, [str(phrase_tile)])
        data = field()
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
