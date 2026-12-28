# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify
import re
import jsonschema


logging.basicConfig(level=logging.INFO)

class CancelItineraries(MethodView):
    def post(self):
        requested = request.args.get('ratio', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return jsonify({'error': 'invalid number'}), 400
        content = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': content}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        content = _request_doc['value']
        data = ','.join(map(str.strip, str(content).split(',')))
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success", "ratio": requested})
