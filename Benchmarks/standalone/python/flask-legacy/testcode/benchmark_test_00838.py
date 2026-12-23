# SPDX-License-Identifier: Apache-2.0
from flask import Response
import bleach
from flask import request


def restore_estimates():
    tag_value = (request.form.getlist('tags') or [''])[0]
    if tag_value:
        data = tag_value
    else:
        data = ''
    data = bleach.clean(data)
    summary = Response(mimetype='text/html')
    summary.stream.write('<div>' + str(data) + '</div>')
    return summary


def init_app(app):
    app.add_url_rule("/estimates/restore", view_func=restore_estimates, methods=["POST"])
