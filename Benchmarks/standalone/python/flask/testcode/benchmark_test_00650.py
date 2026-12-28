# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify


class ActivatePrograms(MethodView):
    def post(self):
        block = request.args.get('id', '')
        data = '{}'.format(block)
        eval(str(data))
        return jsonify({"result": "success"})
