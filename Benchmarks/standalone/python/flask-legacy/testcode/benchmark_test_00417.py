# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import request, jsonify
import jsonschema


def estimate_allocations():
    item = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    data = '%s' % str(item)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/allocations/estimate", view_func=estimate_allocations, methods=["POST"])
