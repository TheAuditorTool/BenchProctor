# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify


class ResumeVendors(MethodView):
    def post(self):
        block = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        if block not in ('ls', 'cat', 'date', 'whoami'):
            return jsonify({'error': 'forbidden'}), 403
        os.popen('ls -l -- ' + str(block)).read()
        return jsonify({"result": "success"})
