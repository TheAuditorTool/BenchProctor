# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify


logging.basicConfig(level=logging.INFO)

class ReassignBatches(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        fields = {'value': tag_value}
        data = fields.get('value', '')
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        processed = _coerced
        logging.info('User action: ' + str(processed))
        return jsonify({"result": "success"})
