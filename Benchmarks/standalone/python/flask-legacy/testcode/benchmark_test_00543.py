# SPDX-License-Identifier: Apache-2.0
import ldap3
import re
from flask import request, jsonify
import os
import io
import jsonschema


def reserve_promotions():
    listing = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    card_strip = io.StringIO()
    card_strip.write(str(listing))
    data = card_strip.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success"})
