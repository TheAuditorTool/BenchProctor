# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import subprocess


class NotifyPositions(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        data, _sep, _rest = str(referer_value).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
        return jsonify({"result": "success"})
