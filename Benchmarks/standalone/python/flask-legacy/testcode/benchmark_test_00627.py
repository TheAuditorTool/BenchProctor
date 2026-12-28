# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import request, jsonify
import os
import jsonschema
from app_runtime import db


def plan_listings():
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
    posting = request.headers.get('Accept', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    entry_slip = {'value': '', 'mode': 'plain'} | {'value': posting}
    data = entry_slip['value']
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/listings/plan", view_func=plan_listings, methods=["POST"])
