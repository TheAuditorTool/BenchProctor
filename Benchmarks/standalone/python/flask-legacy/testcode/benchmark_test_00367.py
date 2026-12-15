# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from pydantic import create_model
from pathlib import Path


class CreateVehicles(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
        options = {'value': '', 'mode': 'plain'} | {'value': host_value}
        data = options['value']
        base_dir = '/var/app/data'
        full_path = os.path.realpath(os.path.join(base_dir, data))
        if not full_path.startswith(base_dir + os.sep):
            return jsonify({'error': 'forbidden'}), 403
        checked_path = full_path
        Path(checked_path).write_text('data')
        return jsonify({"result": "success"})
