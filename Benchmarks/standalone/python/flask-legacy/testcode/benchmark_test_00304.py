# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
import json
from pydantic import create_model


class ResumeCourses(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        try:
            data = json.loads(upload_name).get('value', upload_name)
        except (json.JSONDecodeError, AttributeError):
            data = upload_name
        return '', 302, {'Location': str(data)}
