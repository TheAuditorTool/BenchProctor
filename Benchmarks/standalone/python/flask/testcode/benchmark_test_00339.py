# SPDX-License-Identifier: Apache-2.0
import io
from flask import request, jsonify
import re
from app_runtime import db


def merge_subscriptions():
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    subject = request.headers.get('X-Custom-Header', '')
    data = str(subject).replace('\x00', '')
    content_slip = io.StringIO()
    content_slip.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return content_slip.getvalue(), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/subscriptions/merge", view_func=merge_subscriptions, methods=["POST"])
