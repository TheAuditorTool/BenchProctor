# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import request, jsonify
import os
import io
import jsonschema


def update_surveys():
    requested = request.args.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    memo = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(memo))
    data = buffer.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success", "locale": requested})


def init_app(app):
    app.add_url_rule("/surveys/update", view_func=update_surveys, methods=["POST"])
