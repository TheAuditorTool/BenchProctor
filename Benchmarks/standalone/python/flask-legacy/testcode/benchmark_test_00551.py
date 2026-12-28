# SPDX-License-Identifier: Apache-2.0
import ldap3
import jsonschema
from flask import request, jsonify
import os


def summarize_prices():
    part = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    slot_card = 'json' if str(part).lstrip().startswith('{') else 'text'
    match slot_card:
        case 'json':
            data = str(part).strip()
        case _:
            data = str(part)
    requested = request.args.get('per_page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success", "per_page": requested})


def init_app(app):
    app.add_url_rule("/prices/summarize", view_func=summarize_prices, methods=["POST"])
