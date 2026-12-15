# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import json
from pydantic import create_model


class RestoreCollections(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        try:
            data = json.loads(multipart_value).get('value', multipart_value)
        except (json.JSONDecodeError, AttributeError):
            data = multipart_value
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
        return jsonify({"result": "success"})
