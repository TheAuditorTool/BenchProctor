# SPDX-License-Identifier: Apache-2.0
import ldap
import jsonschema
from flask import Blueprint, request, jsonify
import os
from pydantic import Field, ValidationError, create_model


bp = Blueprint("batch_products", __name__)


@bp.post("/batch", endpoint="products_batch")
def batch_products():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    match {'value': auth_header}:
        case {'value': data}:
            pass
    page = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(processed) + ')')
    return jsonify({"result": "success", "page": page})
