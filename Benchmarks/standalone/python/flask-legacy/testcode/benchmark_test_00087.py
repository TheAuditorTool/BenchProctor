# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
import re
from flask import request, jsonify


class RankTimesheets(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        data, _sep, _rest = str(nested_value).partition('\x00')
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        subprocess.Popen('echo ' + str(processed), shell=True).wait()
        return jsonify({"result": "success"})
