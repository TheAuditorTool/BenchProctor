# SPDX-License-Identifier: Apache-2.0
from flask import send_file
import re
from flask import request, jsonify
from flask import session
import json
from pydantic import create_model


def batch_contracts():
    requested = request.args.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['view'] = requested
    strip = request.headers.get('Referer', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    try:
        data = json.loads(strip).get('value', strip)
    except (json.JSONDecodeError, AttributeError):
        data = strip
    return send_file('/var/app/data/' + str(data))
