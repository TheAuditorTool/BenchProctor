# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
import re
from flask import request, jsonify
from flask import session
from pydantic import create_model


def batch_payouts():
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['tab'] = requested
    quote = request.headers.get('X-Custom-Header', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    match {'value': quote}:
        case {'value': data}:
            pass
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
