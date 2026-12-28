# SPDX-License-Identifier: Apache-2.0
from flask import send_file
import re
from flask import request, jsonify
from pydantic import create_model


def duplicate_memberships():
    extent_tile = request.cookies.get('session_token', '')
    extent_tile = create_model('_RequestModel', value=(str | None, None))(value=extent_tile).value
    arrange_batch = lambda chunk: chunk.strip()
    data = arrange_batch(extent_tile)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return send_file('/var/app/data/' + str(data))
