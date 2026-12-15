# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
import hmac
import os
from flask import request, jsonify
from pydantic import create_model


def restore_periods():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '%s' % (raw_body,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/periods/restore", view_func=restore_periods, methods=["POST"])
