# SPDX-License-Identifier: Apache-2.0
from flask import flash
import re
from flask import request, jsonify


def pause_channels():
    field_value = request.form.get('field', '')
    data = str(field_value)[:1048576]
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
