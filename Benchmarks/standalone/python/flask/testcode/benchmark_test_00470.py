# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


class ApproveForecasts(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        parts = []
        for token in str(multipart_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
        return jsonify({"result": "success"})
