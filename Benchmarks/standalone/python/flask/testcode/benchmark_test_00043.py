# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
from pydantic import Field, ValidationError, create_model


class PriceEvents(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        match {'value': graphql_var}:
            case {'value': data}:
                pass
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        processed = data
        print('user action: ' + str(processed), file=sys.stderr)
        return jsonify({"result": "success", "page": page})
