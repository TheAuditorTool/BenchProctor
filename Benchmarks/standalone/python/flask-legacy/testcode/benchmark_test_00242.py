# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import logging
import re
from flask import request, jsonify


def present_row(raw):
    def rework_strip():
        return raw.strip()
    return rework_strip
logging.basicConfig(level=logging.INFO)

class ExtendPayouts(MethodView):
    def post(self):
        piece = request.form.get('multipart_field', '')
        phrase_row = present_row(piece)
        data = phrase_row()
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        logging.info('User action: ' + str(data))
        return jsonify({"result": "success"})
