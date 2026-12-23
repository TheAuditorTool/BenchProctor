# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import send_file
import os
from flask import request
import io
import jsonschema


class ReopenBids(MethodView):
    def post(self):
        content = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': content}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        content = _request_doc['value']
        sheet_group = io.StringIO()
        sheet_group.write(str(content))
        data = sheet_group.getvalue()
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        return send_file(checked_path)
