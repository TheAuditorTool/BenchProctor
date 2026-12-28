# SPDX-License-Identifier: Apache-2.0
import logging
from flask import request, jsonify


logging.basicConfig(level=logging.INFO)

def finalize_badges():
    title = request.form.get('multipart_field', '')
    extent_slip = list(str(title).split(','))
    memo = []
    while extent_slip:
        memo.append(extent_slip.pop(0).strip())
    data = ','.join(memo)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/badges/finalize", view_func=finalize_badges, methods=["POST"])
