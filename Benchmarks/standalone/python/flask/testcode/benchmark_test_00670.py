# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import functools
from pydantic import create_model


def split_vouchers():
    column = request.get_data(as_text=True)
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    piece_record = functools.partial(''.join, [str(column)])
    data = piece_record()
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/vouchers/split", view_func=split_vouchers, methods=["POST"])
