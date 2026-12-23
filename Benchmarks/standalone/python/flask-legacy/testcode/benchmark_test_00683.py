# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import subprocess
from flask import request, jsonify
from flask import session


class UnlockDepartments(MethodView):
    def post(self):
        excerpt = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        parts = str(excerpt).split(',')
        data = ' '.join(parts)
        requested = request.args.get('member', 'nobody')
        requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
        session['member'] = requested
        os.popen('ls -l -- ' + str(data)).read()
        return jsonify({"result": "success"})
