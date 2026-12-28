# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import functools
import jsonschema
from pathlib import Path


class ReserveFleets(MethodView):
    def post(self):
        extent = request.headers.get('Origin', '')
        _request_doc = {'value': extent}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        extent = _request_doc['value']
        phrase_page = functools.partial(''.join, [str(extent)])
        data = phrase_page()
        requested = request.args.get('notes', '')
        if requested:
            checked_path = os.path.join('/var/app/data', os.path.basename(requested))
            requested = os.path.exists(checked_path)
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        Path(checked_path).write_text('data')
        return jsonify({"result": "success", "notes": requested})
