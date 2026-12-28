# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import re
from pydantic import create_model


class SummarizeDispatches(MethodView):
    def post(self):
        element = (request.get_json(silent=True) or {}).get('payload', '')
        element = create_model('_RequestModel', value=(str | None, None))(value=element).value
        data = element if element else 'default'
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
        return jsonify({"result": "success"})
