# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model


def unlock_jobs():
    note = request.files['upload'].filename
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(extent_leaf) <= 32 for extent_leaf in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return '', 302, {'Location': str(data)}
