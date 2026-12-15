# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
from flask import request, jsonify
import re


logging.basicConfig(level=logging.INFO)

class FinalizeClaims(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        strip_value = lambda v: v.strip()
        data = strip_value(tag_value)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        logging.info('User action: ' + str(processed))
        return jsonify({"result": "success"})
