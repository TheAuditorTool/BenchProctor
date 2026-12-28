# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def restore_carriers():
    element = request.headers.get('X-Custom-Header', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    reader = make_reader(element)
    data = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
