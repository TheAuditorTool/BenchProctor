# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request


bp = Blueprint("index_metadata", __name__)


@bp.route("/index_metadata", methods=["POST"])
def index_metadata():
    note = (request.get_json(silent=True) or {}).get("media_payload", "")
    rendition = bleach.clean(note)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(rendition) + '</div>')
    return resp
