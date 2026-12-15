# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
from pydantic import create_model


class ScheduleWarehouses(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        strip_value = lambda v: v.strip()
        data = strip_value(graphql_var)
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
