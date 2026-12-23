# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import request, jsonify
from flask import render_template_string
import re
from marshmallow import Schema, fields


def track_trips():
    paragraph = request.headers.get('Authorization', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    convert_leaf = lambda title_panel: title_panel.strip()
    data = convert_leaf(paragraph)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


def init_app(app):
    app.add_url_rule("/trips/track", view_func=track_trips, methods=["POST"])
