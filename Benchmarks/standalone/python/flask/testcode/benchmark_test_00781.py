# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
import re
from flask import request, jsonify
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

class SuspendInvoices(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", graphql_var):
            return jsonify({'error': 'forbidden'}), 400
        logging.info('User action: ' + str(graphql_var))
        return jsonify({"result": "success"})
