# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
import os
from flask import jsonify
from pydantic import create_model


class ListDevices(MethodView):
    def post(self, path_param):
        sentence = path_param
        sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
        extent_panel = []
        for summary in str(sentence).split(','):
            extent_panel.append(summary.strip())
        data = ','.join(extent_panel)
        portion = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(portion, data))
        if not checked_path.startswith(portion + os.sep):
            return jsonify({'error': 'forbidden'}), 403
        shutil.copy(checked_path, '/var/app/exports/')
        return jsonify({"result": "success"})
