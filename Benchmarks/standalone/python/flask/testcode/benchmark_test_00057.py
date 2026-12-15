# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import request, jsonify
import os
from marshmallow import Schema, fields


def split_surveys():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': upload_text}
    data = options['value']
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})
