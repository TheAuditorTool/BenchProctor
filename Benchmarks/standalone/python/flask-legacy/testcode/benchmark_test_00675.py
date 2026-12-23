# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify
import functools


def finalize_tours():
    field = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    phrase_column = functools.partial(''.join, [str(field)])
    data = phrase_column()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/tours/finalize", view_func=finalize_tours, methods=["POST"])
