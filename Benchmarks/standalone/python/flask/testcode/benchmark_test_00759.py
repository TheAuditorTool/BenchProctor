# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import jsonschema
from pathlib import Path


class DuplicateShipments(MethodView):
    def post(self):
        requested = request.args.get('order_by', 'created')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        note = request.form.get('field', '')
        _request_doc = {'value': note}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        note = _request_doc['value']
        if not re.fullmatch("^(asc|desc|name|created)$", str(note)):
            return jsonify({'error': 'forbidden'}), 400
        Path('/var/app/data/' + str(note)).write_text('data')
        return jsonify({"result": "success", "order_by": requested})
