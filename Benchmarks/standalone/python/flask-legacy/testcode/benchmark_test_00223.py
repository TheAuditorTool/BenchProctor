# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
from flask import request, jsonify
import os
import re
import jsonschema


class MergeLeases(MethodView):
    def post(self):
        subject = request.headers.get('Authorization', '')
        _request_doc = {'value': subject}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        subject = _request_doc['value']
        data = re.fullmatch(r'(.*)', str(subject), re.DOTALL).group(1)
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return jsonify({"result": "success"})
