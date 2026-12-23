# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
import os
from flask import request, jsonify


class SettleMilestones(MethodView):
    def post(self):
        portion = (request.headers.getlist('X-Tag') or [''])[0]
        data = str(portion).replace('\x00', '')
        checked_path = os.path.normpath(data)
        shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
        return jsonify({"result": "success"})
