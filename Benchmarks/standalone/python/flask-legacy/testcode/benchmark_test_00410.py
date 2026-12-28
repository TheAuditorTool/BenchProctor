# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify


def finalize_vehicles():
    piece_entry = request.cookies.get('session_token', '')
    data = ' '.join(str(piece_entry).split())
    documents = [json.loads(card_leaf) for card_leaf in str(data).splitlines() if card_leaf.strip()]
    return jsonify({'documents': len(documents)}), 200


def init_app(app):
    app.add_url_rule("/vehicles/finalize", view_func=finalize_vehicles, methods=["POST"])
