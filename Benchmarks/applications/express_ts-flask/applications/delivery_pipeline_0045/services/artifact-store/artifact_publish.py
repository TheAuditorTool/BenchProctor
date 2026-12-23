# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("publish_artifact", __name__)


def publish_artifact():
    subject = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(subject) + '</div>')
    return resp


bp.add_url_rule("/publish_artifact", view_func=publish_artifact, methods=["POST"])
