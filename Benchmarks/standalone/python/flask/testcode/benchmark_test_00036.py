# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
from flask import request, jsonify


def track_kits():
    raw_body = request.get_data(as_text=True)
    data = '{}'.format(raw_body)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    stream = io.FileIO(checked_path)
    return Response(stream, mimetype='application/octet-stream')
