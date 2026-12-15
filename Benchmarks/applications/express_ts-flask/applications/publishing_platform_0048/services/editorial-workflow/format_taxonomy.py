# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("format_taxonomy", __name__)


def format_taxonomy():
    phrase = request.headers.get('X-Forwarded-Host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    if phrase:
        addendum = phrase
    else:
        addendum = ''
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(addendum) + "'")
    return jsonify({"result": "success"})


bp.add_url_rule("/format_taxonomy", view_func=format_taxonomy, methods=["POST"])
