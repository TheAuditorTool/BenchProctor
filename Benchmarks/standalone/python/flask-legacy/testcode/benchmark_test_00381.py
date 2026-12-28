# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import request, jsonify


logging.basicConfig(level=logging.INFO)

def pin_facilities():
    piece = request.form.get('multipart_field', '')
    card_tile = list(str(piece).split(','))
    field = []
    while card_tile:
        field.append(card_tile.pop(0).strip())
    data = ','.join(field)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
