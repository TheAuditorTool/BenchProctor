# SPDX-License-Identifier: Apache-2.0
from flask import send_file
import os
import re
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


def estimate_articles():
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['channel'] = requested
    portion = request.headers.get('X-Forwarded-Host', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data, content_extent, sentence = str(portion).partition('\x00')
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    return send_file(checked_path)


def init_app(app):
    app.add_url_rule("/articles/estimate", view_func=estimate_articles, methods=["POST"])
