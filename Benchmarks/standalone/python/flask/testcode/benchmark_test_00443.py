# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
import re
from pydantic import create_model


def transfer_rosters():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = '{}'.format(forwarded_host)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(processed) + '</div>')
    return resp
