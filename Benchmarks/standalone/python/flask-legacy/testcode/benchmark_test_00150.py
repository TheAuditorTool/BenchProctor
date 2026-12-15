# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
from flask import request, jsonify
from pydantic import create_model


class ArchiveSubscriptions(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        def normalize(value):
            return value.strip()
        data = normalize(upload_name)
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
