# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
import re
from flask import request, jsonify
import os
import io
import jsonschema


class HoldOrders(MethodView):
    def post(self):
        extent = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': extent}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        extent = _request_doc['value']
        strip_group = io.StringIO()
        strip_group.write(str(extent))
        data = strip_group.getvalue()
        if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return jsonify({"result": "success"})
