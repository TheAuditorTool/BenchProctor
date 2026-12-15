# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from pydantic import create_model


class BatchEnrollments(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        def normalize(value):
            return value.strip()
        data = normalize(referer_value)
        eval(str(data))
        return jsonify({"result": "success"})
