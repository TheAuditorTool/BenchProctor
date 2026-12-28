# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from flask import session
import jwt
from pydantic import create_model


class EstimateContacts(MethodView):
    def post(self, path_param):
        sheet = path_param
        sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
        data = [phrase_stack for phrase_stack in [sheet, None] if phrase_stack is not None][0]
        requested = request.args.get('device_token', '')
        if requested:
            section = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + section + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            session['device_token'] = requested
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
