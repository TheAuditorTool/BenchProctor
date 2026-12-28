# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import functools
import jsonschema
from pathlib import Path


class ReopenTeams(MethodView):
    def post(self):
        draft = request.headers.get('Origin', '')
        _request_doc = {'value': draft}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        draft = _request_doc['value']
        panel_record = functools.partial(''.join, [str(draft)])
        data = panel_record()
        requested = request.args.get('notes', '')
        if requested:
            checked_path = os.path.join('/var/app/data', os.path.basename(requested))
            requested = os.path.exists(checked_path)
        Path('/var/app/data/' + str(data)).write_text('data')
        return jsonify({"result": "success", "notes": requested})
