# SPDX-License-Identifier: Apache-2.0
import re
import bleach
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


def reserve_locations():
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        session['bio'] = requested
    text = request.files['upload'].read().decode('utf-8', 'ignore')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    def normalize(value):
        return value.strip()
    data = normalize(text)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return '<div>' + str(data) + '</div>'


def init_app(app):
    app.add_url_rule("/locations/reserve", view_func=reserve_locations, methods=["POST"])
