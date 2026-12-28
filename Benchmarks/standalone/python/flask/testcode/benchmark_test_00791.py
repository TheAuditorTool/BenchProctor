# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify


logging.basicConfig(level=logging.INFO)

class ShowContracts(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        def settle_piece(cell):
            yield cell
        data = next(settle_piece(nested_value))
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
