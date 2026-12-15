# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify
import jsonschema


bp = Blueprint("pause_tenants", __name__)


@bp.post("/pause", endpoint="tenants_pause")
def pause_tenants():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = '%s' % str(auth_header)
    session['data'] = str(data)
    return jsonify({"result": "success"})
