# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from pydantic import create_model
from pathlib import Path


def notify_wishlists():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    def values(item):
        yield item
    data = next(values(referer_value))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    Path('/var/app/data/' + str(processed)).write_text('data')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/wishlists/notify", view_func=notify_wishlists, methods=["POST"])
