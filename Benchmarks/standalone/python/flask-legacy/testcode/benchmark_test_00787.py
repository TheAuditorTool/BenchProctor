# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model


class TrackTimesheets(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        data = '%s' % str(multipart_value)
        for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
            element.clear()
        return jsonify({"result": "success"})
