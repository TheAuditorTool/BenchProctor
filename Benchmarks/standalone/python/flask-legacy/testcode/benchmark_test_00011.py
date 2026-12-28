# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import request, jsonify
from pydantic import create_model


def split_collections():
    column = request.headers.get('Referer', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(column).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/collections/split", view_func=split_collections, methods=["POST"])
