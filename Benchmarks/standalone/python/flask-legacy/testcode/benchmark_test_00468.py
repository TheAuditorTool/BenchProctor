# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify


def cancel_payments():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    options = {'value': '', 'mode': 'plain'} | {'value': graphql_var}
    data = options['value']
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
