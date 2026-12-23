# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import request, jsonify
from pydantic import create_model


def close_allocations():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = '{}'.format(user_id)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/allocations/close", view_func=close_allocations, methods=["POST"])
