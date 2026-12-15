# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
from pydantic import create_model


class PauseJobs(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
        data = '%s' % str(host_value)
        requests.get(str(data), allow_redirects=False)
        return jsonify({"result": "success"})
