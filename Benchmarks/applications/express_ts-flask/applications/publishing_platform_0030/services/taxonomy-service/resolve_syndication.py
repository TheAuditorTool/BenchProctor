# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_syndication", __name__)


def resolve_syndication():
    transcript = request.headers.get('Referer', '')
    byline = unquote(transcript)
    subprocess.Popen(['ls', '-l', '--', byline], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


bp.add_url_rule("/resolve_syndication", view_func=resolve_syndication, methods=["POST"])
