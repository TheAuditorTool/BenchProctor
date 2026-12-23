# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import request, jsonify
from pydantic import create_model


def pause_segments():
    title = request.headers.get('Referer', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    match {'value': title}:
        case {'value': data}:
            pass
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/segments/pause", view_func=pause_segments, methods=["POST"])
