# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import request, jsonify
import io


logging.basicConfig(level=logging.INFO)

def assign_shifts():
    tile = (request.form.getlist('tags') or [''])[0]
    summary_field = io.StringIO()
    summary_field.write(str(tile))
    data = summary_field.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/shifts/assign", view_func=assign_shifts, methods=["POST"])
