# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema
from pathlib import Path


@dataclass
class DocketPanel:
    payload: str
    content_type: str = 'text/plain'

class RankWorkorders(MethodView):
    def post(self):
        slot = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': slot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        slot = _request_doc['value']
        page_block = DocketPanel(payload=slot)
        data = page_block.payload
        row = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(row, data))
        if not checked_path.startswith(row + os.sep):
            return jsonify({'error': 'forbidden'}), 403
        Path(checked_path).write_text('data')
        return jsonify({"result": "success"})
