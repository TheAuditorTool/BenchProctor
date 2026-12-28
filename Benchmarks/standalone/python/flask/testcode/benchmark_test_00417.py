# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
from pydantic import create_model


class ReviewCategories(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        cell = str(graphql_var).split(',')
        data = ' '.join(cell)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
