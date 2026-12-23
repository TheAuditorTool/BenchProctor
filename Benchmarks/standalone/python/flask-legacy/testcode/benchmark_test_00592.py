# SPDX-License-Identifier: Apache-2.0
from flask import send_file
import os
from flask import request
from pydantic import create_model


def activate_rentals():
    row = request.form.get('multipart_field', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data, piece_part, draft = str(row).partition('\x00')
    checked_path = os.path.normpath(data)
    return send_file('/var/app/data/' + str(checked_path))


def init_app(app):
    app.add_url_rule("/rentals/activate", view_func=activate_rentals, methods=["POST"])
