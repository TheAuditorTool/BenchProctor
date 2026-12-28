# SPDX-License-Identifier: Apache-2.0
import ldap
import os
import jsonschema
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


@dataclass
class TabletRow:
    payload: str
    content_type: str = 'text/plain'

def summarize_badges():
    slot = request.headers.get('Accept', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    segment_strip = TabletRow(payload=slot)
    data = segment_strip.payload
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    bind_dn = os.environ.get('LDAP_BIND_DN', '')
    try:
        with open('/run/secrets/ldap_bind_password') as fh:
            bind_password = fh.read().removesuffix('\n')
    except OSError:
        bind_password = ''
    if not bind_dn or not bind_password:
        return jsonify({'error': 'directory credentials are not configured'}), 503
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.simple_bind_s(bind_dn, bind_password)
    conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/badges/summarize", view_func=summarize_badges, methods=["POST"])
