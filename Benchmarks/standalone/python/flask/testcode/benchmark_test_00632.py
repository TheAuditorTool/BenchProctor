# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import jsonify
from pydantic import create_model
from pathlib import Path


class CloseSegments(MethodView):
    def post(self, path_param):
        path_value = path_param
        path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
        data = '%s' % str(path_value)
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        Path(checked_path).write_text('data')
        return jsonify({"result": "success"})
