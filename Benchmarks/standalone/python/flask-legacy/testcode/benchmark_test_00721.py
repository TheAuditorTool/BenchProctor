# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import subprocess
from pydantic import create_model


class UpdateFleets(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
        parts = []
        for token in str(header_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        subprocess.check_output('ls -l -- ' + str(data), shell=True)
        return jsonify({"result": "success"})
