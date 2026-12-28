# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import re
import json
from flask import request, jsonify
from pydantic import create_model


class TransferPlans(MethodView):
    def post(self):
        section = (request.get_json(silent=True) or {}).get('payload', '')
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        data = json.loads(section).get('value', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        os.system('echo ' + str(data))
        return jsonify({"result": "success"})
