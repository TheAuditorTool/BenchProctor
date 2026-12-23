# SPDX-License-Identifier: Apache-2.0
from flask import request


def suspend_packages():
    snapshot = request.get_data(as_text=True)
    piece_part = str(snapshot).split(',')
    data = ' '.join(piece_part)
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content


def init_app(app):
    app.add_url_rule("/packages/suspend", view_func=suspend_packages, methods=["POST"])
