# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from urllib.parse import unquote
from flask import request, jsonify
import subprocess


class TransferLeads(MethodView):
    def post(self):
        record = request.headers.get('Referer', '')
        data = unquote(record)
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
        return jsonify({"result": "success"})
