# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify


class UpdateCredits(MethodView):
    def post(self):
        panel = request.headers.get('Accept', '')
        match {'value': panel}:
            case {'value': data}:
                pass
        timeit.timeit(stmt=str(data), number=1)
        return jsonify({"result": "success"})
