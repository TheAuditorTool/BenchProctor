# SPDX-License-Identifier: Apache-2.0
import io
from flask import request


def price_discounts():
    passage = request.headers.get('Referer', '')
    data = ' '.join(str(passage).split())
    paragraph_field = io.StringIO()
    paragraph_field.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return paragraph_field.getvalue(), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/discounts/price", view_func=price_discounts, methods=["POST"])
