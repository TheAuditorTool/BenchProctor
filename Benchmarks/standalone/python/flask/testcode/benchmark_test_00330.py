# SPDX-License-Identifier: Apache-2.0
import logging
from flask import request, jsonify
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def list_courses():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    try:
        graphql_var = float(graphql_var)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    logging.info('User action: ' + str(graphql_var))
    return jsonify({"result": "success"})
