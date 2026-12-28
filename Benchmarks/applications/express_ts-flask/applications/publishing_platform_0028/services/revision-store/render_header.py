# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
import os


bp = Blueprint("render_header", __name__)


def render_header():
    phrase = os.environ.get('PUBLISHING_INPUT_0028', '')
    strip_value = lambda v: v.strip()
    byline = strip_value(phrase)
    parsed = json.JSONDecoder().decode(str(byline))
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/render_header", view_func=render_header, methods=["POST"])
