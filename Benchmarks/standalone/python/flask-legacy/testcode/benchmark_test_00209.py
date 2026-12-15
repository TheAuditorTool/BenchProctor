# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
from flask import request, jsonify
import os
import re
import jsonschema


class SettleTrips(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        _request_doc = {'value': forwarded_host}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_host = _request_doc['value']
        data = ','.join(map(str.strip, str(forwarded_host).split(',')))
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
        return jsonify({"result": "success"})
