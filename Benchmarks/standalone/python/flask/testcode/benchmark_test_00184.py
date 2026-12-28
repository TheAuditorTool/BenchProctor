# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import subprocess
import base64
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


class FinalizeDispatches(MethodView):
    def post(self):
        requested = request.args.get('reviewer', 'daemon')
        requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('reviewer=' + str(requested),))
        raw_body = request.get_data(as_text=True)
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
        os.system('echo ' + str(data))
        return jsonify({"result": "success"})
