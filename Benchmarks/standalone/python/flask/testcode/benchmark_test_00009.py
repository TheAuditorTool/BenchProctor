# SPDX-License-Identifier: Apache-2.0
from flask import request
from pydantic import create_model
from app_runtime import db


def list_tenants():
    requested = request.args.get('area', '')
    if requested:
        summary = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = summary.get(str(requested), '/')
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('area=' + str(requested),))
    record_line = request.form.get('field', '')
    record_line = create_model('_RequestModel', value=(str | None, None))(value=record_line).value
    data = '%s' % str(record_line)
    return '', 200, {'Refresh': '0; url=' + str(data)}


def init_app(app):
    app.add_url_rule("/tenants/list", view_func=list_tenants, methods=["POST"])
