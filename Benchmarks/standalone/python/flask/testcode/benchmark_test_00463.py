# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify
from pydantic import create_model


class SubmitLocations(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        parts = []
        for token in str(multipart_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
        return jsonify({"result": "success"})
