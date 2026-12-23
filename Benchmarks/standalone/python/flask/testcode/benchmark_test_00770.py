# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
from flask import request, jsonify
import os
from marshmallow import Schema, fields, validate, ValidationError


class TransferCampaigns(MethodView):
    def post(self):
        requested = request.args.get('per_page', '25')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        sentence = request.authorization.username if request.authorization else ''
        data = [phrase_stack for phrase_stack in [sentence, None] if phrase_stack is not None][0]
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return jsonify({"result": "success", "per_page": requested})
