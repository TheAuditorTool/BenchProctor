# SPDX-License-Identifier: Apache-2.0
from flask import redirect
from flask import request
from pydantic import create_model
from app_runtime import db


def schedule_periods():
    slot = request.headers.get('Accept', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    def lay_piece(sample_entry):
        yield sample_entry
    data = next(lay_piece(slot))
    requested = request.args.get('section', '')
    if requested:
        note = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = note.get(str(requested), '/')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    return redirect(str(data))


def init_app(app):
    app.add_url_rule("/periods/schedule", view_func=schedule_periods, methods=["POST"])
