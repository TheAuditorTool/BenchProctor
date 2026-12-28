# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import re
from flask import request, jsonify
from flask import render_template_string
from flask import session


def settle_shifts():
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['view'] = requested
    slot = request.headers.get('Accept', '')
    def reshape_tile(slot_strip):
        return slot_strip.strip()
    data = reshape_tile(slot)
    content = Markup(render_template_string('<div>{{ value }}</div>', value=str(data)))
    return render_template_string('<section>{{ content }}</section>', content=content)


def init_app(app):
    app.add_url_rule("/shifts/settle", view_func=settle_shifts, methods=["POST"])
