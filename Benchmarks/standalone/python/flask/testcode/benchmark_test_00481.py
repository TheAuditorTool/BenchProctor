# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify


def reserve_articles():
    header_value = request.headers.get('X-Custom-Header', '')
    data = ' '.join(str(header_value).split())
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')


def init_app(app):
    app.add_url_rule("/articles/reserve", view_func=reserve_articles, methods=["POST"])
