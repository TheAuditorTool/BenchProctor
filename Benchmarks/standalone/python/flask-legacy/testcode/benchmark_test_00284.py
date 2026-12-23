# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


class HoldDonations(MethodView):
    def post(self):
        summary = request.authorization.username if request.authorization else ''
        summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
        parts = []
        for token in str(summary).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        requested = request.args.get('assignee', 'root')
        requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
        os.system('echo ' + str(data))
        return jsonify({"result": "success", "assignee": requested})
