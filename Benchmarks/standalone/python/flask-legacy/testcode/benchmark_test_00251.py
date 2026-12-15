# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def extend_registrations():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
    parts = str(graphql_var).split(',')
    data = ' '.join(parts)
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
