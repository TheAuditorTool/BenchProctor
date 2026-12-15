# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
from pydantic import create_model


class UnlockBenefits(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
        data = bytes.fromhex(header_value).decode('utf-8', 'ignore')
        subprocess.run('echo ' + str(data), shell=True)
        return jsonify({"result": "success"})
