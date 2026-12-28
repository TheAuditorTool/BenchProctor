# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from flask import session
import jwt
from marshmallow import Schema, fields


class PinAddresses(MethodView):
    def post(self):
        entry = request.form.get('field', '')
        entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
        data, posting_page, extent = str(entry).partition('\x00')
        requested = request.args.get('device_token', '')
        if requested:
            part_unit = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + part_unit + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            session['device_token'] = requested
        with open('/etc/app/keys/issuer.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
