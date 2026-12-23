# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields


class ConfirmBenefits(MethodView):
    def post(self):
        entry = (request.form.getlist('tags') or [''])[0]
        entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
        arrange_item = lambda heading_extent: heading_extent.strip()
        data = arrange_item(entry)
        requested = request.args.get('assignee', 'root')
        requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
        subprocess.run('echo ' + str(data), shell=True)
        return jsonify({"result": "success", "assignee": requested})
