# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import sys
from flask import request, jsonify
from pydantic import create_model


class PauseProjects(MethodView):
    def post(self):
        element = request.get_data(as_text=True)
        element = create_model('_RequestModel', value=(str | None, None))(value=element).value
        data = str(element).replace('\x00', '')
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return jsonify({"result": "success"})
