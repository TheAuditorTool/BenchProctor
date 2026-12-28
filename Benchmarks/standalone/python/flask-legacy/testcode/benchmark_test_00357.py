# SPDX-License-Identifier: Apache-2.0
import logging
from flask import request, jsonify
from flask import session
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def assign_terms():
    memo = request.files['upload'].filename
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = '%s' % (memo,)
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    session['sort'] = requested
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/terms/assign", view_func=assign_terms, methods=["POST"])
