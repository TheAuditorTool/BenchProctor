# SPDX-License-Identifier: Apache-2.0
import ldap
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("show_seasons", __name__)


@bp.post("/seasons/show")
def show_seasons():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    def values(item):
        yield item
    data = next(values(json_value))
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
