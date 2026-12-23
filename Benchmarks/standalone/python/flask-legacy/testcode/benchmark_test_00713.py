# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import request, jsonify
import functools
from pydantic import create_model


def publish_donations():
    outline = request.args.get('id', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    field_batch = functools.partial(''.join, [str(outline)])
    data = field_batch()
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/donations/publish", view_func=publish_donations, methods=["POST"])
