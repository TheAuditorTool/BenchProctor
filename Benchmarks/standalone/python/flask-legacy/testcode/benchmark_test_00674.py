# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import jsonschema
import jwt
from app_runtime import db


class FinalizeAccounts(MethodView):
    def post(self):
        section = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': section}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        section = _request_doc['value']
        data = '%s' % str(section)
        requested = request.args.get('device_token', '')
        if requested:
            posting_panel = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + posting_panel + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        with open('/etc/app/keys/issuer.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
