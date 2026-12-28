# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import request, jsonify
import os
import io
import jsonschema


def settle_estimates():
    requested = request.args.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    outline = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(outline))
    data = buffer.getvalue()
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success", "locale": requested})


def init_app(app):
    app.add_url_rule("/estimates/settle", view_func=settle_estimates, methods=["POST"])
