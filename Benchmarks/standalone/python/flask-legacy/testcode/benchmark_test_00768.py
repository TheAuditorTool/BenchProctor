# SPDX-License-Identifier: Apache-2.0
import re
import markdown
import bleach
from flask import request, jsonify
from flask import session


def tally_locations():
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        session['bio'] = requested
    chunk = request.headers.get('User-Agent', '')
    data = chunk if chunk else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return '<div>' + str(data) + '</div>'
