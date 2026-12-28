# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from flask import render_template_string
from flask import session


def track_quotes(path_param):
    text = path_param
    data, _sep, _rest = str(text).partition('\x00')
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['locale'] = requested
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
