# SPDX-License-Identifier: Apache-2.0
import ldap
import jsonschema
from flask import request, jsonify
import os
from marshmallow import Schema, fields


def deliver_line(raw):
    def present_field():
        return raw.strip()
    return present_field

def merge_events():
    panel = request.files['upload'].read().decode('utf-8', 'ignore')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    phrase_panel = deliver_line(panel)
    data = phrase_panel()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/events/merge", view_func=merge_events, methods=["POST"])
