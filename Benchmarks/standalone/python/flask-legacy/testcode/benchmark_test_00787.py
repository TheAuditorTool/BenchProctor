# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import re
from flask import request, jsonify
from pydantic import create_model


class SettleDepartments(MethodView):
    def post(self):
        requested = request.args.get('direction', 'desc')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        draft = request.files['upload'].read().decode('utf-8', 'ignore')
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        parts = []
        for token in str(draft).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.Popen('echo ' + str(data), shell=True).wait()
        return jsonify({"result": "success", "direction": requested})
