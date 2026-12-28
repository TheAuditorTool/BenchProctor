# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import request, jsonify


def unfold_row(raw):
    def restate_lot():
        return raw.strip()
    return restate_lot
logging.basicConfig(level=logging.INFO)

def pin_teams():
    field = request.form.get('multipart_field', '')
    block_unit = unfold_row(field)
    data = block_unit()
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/teams/pin", view_func=pin_teams, methods=["POST"])
