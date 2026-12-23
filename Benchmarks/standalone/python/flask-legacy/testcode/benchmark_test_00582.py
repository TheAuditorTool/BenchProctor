# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import subprocess
from pydantic import create_model


class ShowEvents(MethodView):
    def post(self):
        heading = (request.get_json(silent=True) or {}).get('payload', '')
        heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
        parts = []
        for token in str(heading).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
        return jsonify({"result": "success"})
