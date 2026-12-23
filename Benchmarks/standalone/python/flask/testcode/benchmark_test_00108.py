# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import jsonschema
from pathlib import Path


class SplitVenues(MethodView):
    def post(self):
        requested = request.args.get('order_by', 'created')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        sentence = request.form.get('field', '')
        _request_doc = {'value': sentence}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sentence = _request_doc['value']
        Path('/var/app/data/' + str(sentence)).write_text('data')
        return jsonify({"result": "success", "order_by": requested})
