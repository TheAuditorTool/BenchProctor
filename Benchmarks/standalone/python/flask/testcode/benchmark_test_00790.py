# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import bleach
from flask import request
from flask import render_template_string
from app_runtime import db


def rank_programs():
    requested = request.args.get('greeting', '')
    if requested:
        requested = bleach.clean(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('greeting=' + str(requested),))
    clause = request.get_data(as_text=True)
    data = clause if clause else 'default'
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


def init_app(app):
    app.add_url_rule("/programs/rank", view_func=rank_programs, methods=["POST"])
