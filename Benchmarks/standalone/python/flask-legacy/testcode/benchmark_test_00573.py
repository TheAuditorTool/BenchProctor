# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema
from pathlib import Path


@dataclass
class CasebookLine:
    payload: str
    content_type: str = 'text/plain'

class ResumeEstimates(MethodView):
    def post(self):
        title = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': title}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        title = _request_doc['value']
        remark_column = CasebookLine(payload=title)
        data = remark_column.payload
        checked_path = os.path.normpath(data)
        Path('/var/app/data/' + str(checked_path)).write_text('data')
        return jsonify({"result": "success"})
