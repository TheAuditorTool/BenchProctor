# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import os
from flask import request, jsonify
import re
import jsonschema


class NotifyPositions(MethodView):
    def post(self):
        slot = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': slot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        slot = _request_doc['value']
        data = re.fullmatch(r'(.*)', str(slot), re.DOTALL).group(1)
        bind_dn = os.environ.get('LDAP_BIND_DN', '')
        try:
            with open('/run/secrets/ldap_bind_password') as fh:
                bind_password = fh.read().removesuffix('\n')
        except OSError:
            bind_password = ''
        if not bind_dn or not bind_password:
            return jsonify({'error': 'directory credentials are not configured'}), 503
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.simple_bind_s(bind_dn, bind_password)
        conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
        return jsonify({"result": "success"})
