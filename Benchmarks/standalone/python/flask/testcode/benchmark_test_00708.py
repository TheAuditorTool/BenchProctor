# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model


def reserve_rewards():
    subject = request.authorization.username if request.authorization else ''
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    element_piece = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match element_piece:
        case 'json':
            data = str(subject).strip()
        case _:
            data = str(subject)
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success", "order_by": requested})


def init_app(app):
    app.add_url_rule("/rewards/reserve", view_func=reserve_rewards, methods=["POST"])
