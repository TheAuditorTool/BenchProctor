# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import re
from flask import request, jsonify
from pydantic import create_model


class SuspendFleets(MethodView):
    def post(self):
        fragment = (request.get_json(silent=True) or {}).get('payload', '')
        fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
        parts = []
        for token in str(fragment).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        os.popen('ls -l -- ' + str(data)).read()
        return jsonify({"result": "success"})
