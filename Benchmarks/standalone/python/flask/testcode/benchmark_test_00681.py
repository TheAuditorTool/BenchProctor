# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify
import re
import jsonschema


logging.basicConfig(level=logging.INFO)

class ReviewBalances(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        data = f'{upload_text!s}'
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        logging.info('User action: ' + str(processed))
        return jsonify({"result": "success"})
