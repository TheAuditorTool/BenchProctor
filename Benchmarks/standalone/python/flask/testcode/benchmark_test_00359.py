# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify


class FinalizePrograms(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        def unfold_line(record):
            return record.strip()
        data = unfold_line(user_id)
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        os.unlink(checked_path)
        return jsonify({"result": "success"})
