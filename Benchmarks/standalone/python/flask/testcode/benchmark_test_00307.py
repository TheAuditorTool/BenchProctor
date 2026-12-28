# SPDX-License-Identifier: Apache-2.0
from flask import send_file
import re
from flask import request, jsonify
from flask import session
import json
from pydantic import create_model


def notify_installments():
    requested = request.args.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['view'] = requested
    clause = request.headers.get('Referer', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    try:
        data = json.loads(clause).get('value', clause)
    except (json.JSONDecodeError, AttributeError):
        data = clause
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    return send_file('/var/app/data/' + str(data))
