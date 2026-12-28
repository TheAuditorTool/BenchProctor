# SPDX-License-Identifier: Apache-2.0
import lxml.html
import html
from flask import request
from app_runtime import db


def batch_packages():
    title_tile = request.headers.get('Accept', '')
    parts = str(title_tile).split(',')
    data = ' '.join(parts)
    requested = request.args.get('signature', '')
    if requested:
        requested = html.escape(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/packages/batch", view_func=batch_packages, methods=["POST"])
