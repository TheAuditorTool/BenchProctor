# SPDX-License-Identifier: Apache-2.0
import lxml.html
import html
from flask import request
from flask import render_template_string
from app_runtime import db


def list_claims():
    subject = request.headers.get('Accept', '')
    parts = str(subject).split(',')
    data = ' '.join(parts)
    requested = request.args.get('signature', '')
    if requested:
        requested = html.escape(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(data)), create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
