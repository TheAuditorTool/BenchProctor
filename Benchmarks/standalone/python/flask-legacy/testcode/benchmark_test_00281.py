# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
from pydantic import create_model


def show_prescriptions():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    def normalize(value):
        return value.strip()
    data = normalize(header_value)
    subprocess.run(['echo', data], shell=False)
    return jsonify({"result": "success"})
