# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
from app_runtime import db


bp = Blueprint("render_bundle", __name__)


def render_bundle():
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    return '<div>' + str(phrase) + '</div>'


bp.add_url_rule("/render_bundle", view_func=render_bundle, methods=["POST"])
