# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import request, jsonify
import os
from marshmallow import Schema, fields


def present_item(raw):
    def combine_stack():
        return raw.strip()
    return combine_stack

def pause_quotes():
    panel = request.files['upload'].read().decode('utf-8', 'ignore')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    phrase_leaf = present_item(panel)
    data = phrase_leaf()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/quotes/pause", view_func=pause_quotes, methods=["POST"])
