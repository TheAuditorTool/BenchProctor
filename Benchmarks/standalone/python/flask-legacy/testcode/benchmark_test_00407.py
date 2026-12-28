# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import request, jsonify
import os
import io
import jsonschema


def merge_visits():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    subject = io.StringIO()
    subject.write(str(header_value))
    data = subject.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/visits/merge", view_func=merge_visits, methods=["POST"])
