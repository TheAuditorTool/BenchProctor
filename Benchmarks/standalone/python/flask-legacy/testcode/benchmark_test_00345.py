# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


class ReassignCollections(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        if multipart_value:
            data = multipart_value
        else:
            data = ''
        defusedxml.ElementTree.fromstring(str(data))
        return jsonify({"result": "success"})
