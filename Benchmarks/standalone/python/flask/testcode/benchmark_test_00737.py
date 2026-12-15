# SPDX-License-Identifier: Apache-2.0
from flask import send_file
from flask import request


def transfer_reservations():
    raw_body = request.get_data(as_text=True)
    def normalize(value):
        return value.strip()
    data = normalize(raw_body)
    return send_file('/var/app/data/' + str(data))


def init_app(app):
    app.add_url_rule("/reservations/transfer", view_func=transfer_reservations, methods=["POST"])
