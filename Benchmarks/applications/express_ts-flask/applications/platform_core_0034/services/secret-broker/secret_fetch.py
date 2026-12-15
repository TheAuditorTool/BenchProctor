# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re


bp = Blueprint("fetch_secret", __name__)


@bp.route("/fetch_secret", methods=["POST"])
def fetch_secret():
    headline = (request.get_json(silent=True) or {}).get("platform_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(headline)):
        return jsonify({'error': 'forbidden'}), 400
    persona = headline
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(persona) + '</div>')
    return resp
