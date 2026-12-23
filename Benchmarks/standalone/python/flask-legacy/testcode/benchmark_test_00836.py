# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import jsonschema
from flask import request, jsonify
import os
from pydantic import Field, ValidationError, create_model


class RescheduleCarriers(MethodView):
    def post(self):
        requested = request.args.get('limit', '20')
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(requested))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        listing = request.headers.get('Authorization', '')
        _request_doc = {'value': listing}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        listing = _request_doc['value']
        data = [excerpt_slip for excerpt_slip in [listing, None] if excerpt_slip is not None][0]
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success", "limit": requested})
