# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import io
from pydantic import create_model


def reassign_itineraries():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    sentence = io.StringIO()
    sentence.write(str(user_id))
    data = sentence.getvalue()
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/itineraries/reassign", view_func=reassign_itineraries, methods=["POST"])
