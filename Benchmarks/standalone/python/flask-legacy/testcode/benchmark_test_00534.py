# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import jsonschema


class ConfirmContracts(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        quantities = [int(q) for q in str(forwarded_ip).split(',')]
        total = np.int32(0)
        try:
            with np.errstate(over='raise'):
                for quantity in quantities:
                    total = total + np.int32(quantity)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'total too large'}), 400
        return jsonify({'total': int(total)}), 200
