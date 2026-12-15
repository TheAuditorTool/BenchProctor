# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("build_manifest", __name__)


def build_manifest():
    paragraph = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    with open('/var/app/data/' + str(paragraph), 'r') as fh:
        content = fh.read()
    return content


bp.add_url_rule("/build_manifest", view_func=build_manifest, methods=["POST"])
