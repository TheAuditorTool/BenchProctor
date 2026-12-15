# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import Blueprint, request, jsonify
import os
import jsonschema
from marshmallow import Schema, fields


bp = Blueprint("reopen_visits", __name__)


@bp.post("/reopen", endpoint="visits_reopen")
def reopen_visits():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    data = '%s' % str(json_value)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success", "page": page})
