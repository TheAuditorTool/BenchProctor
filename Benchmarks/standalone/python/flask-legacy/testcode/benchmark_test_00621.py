# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
from pathlib import Path


class SuspendShifts(MethodView):
    def post(self):
        outline = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': outline}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        outline = _request_doc['value']
        data = '{}'.format(outline)
        Path('/var/app/data/' + str(data)).write_text('data')
        return jsonify({"result": "success"})
