# SPDX-License-Identifier: Apache-2.0
import html
import re
from flask import request, jsonify
from flask import render_template_string
from flask import session


def tally_allocations(path_param):
    notice = path_param
    data, _sep, _rest = str(notice).partition('\x00')
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['locale'] = requested
    data = html.escape(data)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))


def init_app(app):
    app.add_url_rule("/allocations/tally/<path:path_param>", view_func=tally_allocations, methods=["POST"])
