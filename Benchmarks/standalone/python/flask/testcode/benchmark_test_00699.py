# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify


def resume_promotions():
    ua_value = request.headers.get('User-Agent', '')
    data = '%s' % str(ua_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    return '<div>' + str(processed) + '</div>'
